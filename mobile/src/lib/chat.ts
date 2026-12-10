import { supabase } from '@/lib/supabase';

export type Message = {
  id: number;
  plan_id: string;
  user_id: string | null;
  kind: 'text' | 'system';
  body: string;
  created_at: string;
};

export type ChatSummary = {
  plan_id: string;
  title: string;
  city: string;
  starts_on: string;
  last_body: string | null;
  last_kind: 'text' | 'system' | null;
  last_author: string | null;
  last_user_id: string | null;
  last_at: string | null;
};

const FIELDS = 'id, plan_id, user_id, kind, body, created_at';

/** The newest 200 messages, oldest first. */
export async function listMessages(planId: string) {
  const { data, error } = await supabase
    .from('plan_messages')
    .select(FIELDS)
    .eq('plan_id', planId)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false })
    .limit(200);
  if (error) throw error;
  return ((data ?? []) as Message[]).reverse();
}

export async function sendMessage(planId: string, body: string) {
  const { data, error } = await supabase
    .from('plan_messages')
    .insert({ plan_id: planId, body })
    .select(FIELDS)
    .single();
  if (error) throw error;
  return data as Message;
}

/** Calls onMessage for every new message in the plan. Returns a function that stops listening. */
export function subscribeToMessages(planId: string, onMessage: (message: Message) => void) {
  const channel = supabase
    .channel(`plan-messages-${planId}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'plan_messages', filter: `plan_id=eq.${planId}` },
      (payload) => onMessage(payload.new as Message),
    )
    .subscribe();
  return () => {
    supabase.removeChannel(channel);
  };
}

export async function listMyChats() {
  const { data, error } = await supabase.rpc('my_chats');
  if (error) throw error;
  return (data ?? []) as ChatSummary[];
}

const timeFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const dayFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' });

export function formatMessageTime(iso: string) {
  const date = new Date(iso);
  const sameDay = date.toDateString() === new Date().toDateString();
  return sameDay ? timeFormat.format(date) : `${dayFormat.format(date)}, ${timeFormat.format(date)}`;
}
