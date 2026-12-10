import { router } from 'expo-router';
import { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { PlanCard } from '@/components/plan-card';
import { Empty, ErrorState, Loading } from '@/components/state';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { listMyInvites, listMyJoinedPlans, listMyOrganizedPlans } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';

export default function MyPlans() {
  const { session } = useSession();
  const userId = session?.user.id ?? '';
  const { data, error, loading, reload } = useLoad(
    useCallback(async () => {
      const [organized, joined, invites] = await Promise.all([
        listMyOrganizedPlans(userId),
        listMyJoinedPlans(userId),
        listMyInvites(userId),
      ]);
      return { organized, joined, invites };
    }, [userId]),
  );

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={Type.title}>My plans</Text>
        <Button label="Create a plan" onPress={() => router.push('/plan/new')} />
        {loading && !data ? <Loading /> : null}
        {error ? <ErrorState message={error} onRetry={reload} /> : null}
        {data ? (
          <>
            {data.invites.length ? (
              <>
                <Text style={styles.section}>Invitations · {data.invites.length}</Text>
                <View style={styles.list}>
                  {data.invites.map(({ plan, response, reminded }) => (
                    <View key={plan.id} style={styles.invite}>
                      <Text style={styles.inviteNote}>
                        {response === 'declined'
                          ? 'You said you are not going'
                          : `${plan.organizer_name ?? 'An Organizer'} invited you${reminded ? ' · Reminder' : ''}`}
                      </Text>
                      <PlanCard plan={plan} />
                    </View>
                  ))}
                </View>
              </>
            ) : null}
            <Text style={styles.section}>Plans I joined</Text>
            {data.joined.length === 0 ? (
              <Empty title="No plans yet" body='Find a plan in Plans and tap "Ci sto".' />
            ) : (
              <View style={styles.list}>
                {data.joined.map(({ plan, status }) => (
                  <PlanCard key={plan.id} plan={plan} memberStatus={status} />
                ))}
              </View>
            )}
            <Text style={styles.section}>Plans I organize</Text>
            {data.organized.length === 0 ? (
              <Empty title="You have not created a plan yet" />
            ) : (
              <View style={styles.list}>
                {data.organized.map((plan) => (
                  <PlanCard key={plan.id} plan={plan} />
                ))}
              </View>
            )}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.cream },
  content: { padding: Spacing.screen, gap: 16 },
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  list: { gap: 12 },
  invite: { gap: 6 },
  inviteNote: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.blueDark },
});
