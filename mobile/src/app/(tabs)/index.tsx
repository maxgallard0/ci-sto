import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/button';
import { Chip } from '@/components/chip';
import { Notice } from '@/components/notice';
import { PlanCard } from '@/components/plan-card';
import { Empty, ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Spacing } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { getMyInterests, sharedInterestsByPlan } from '@/lib/interests';
import { LANGUAGES } from '@/lib/languages';
import { listPublishedPlans } from '@/lib/plans';
import { useSession } from '@/lib/session';
import { useLoad } from '@/lib/use-load';
import { extrasStore } from '@/preview/plan-extras';
import { ExperienceCards } from '@/components/experience-cards';

/** Plans feed. STU-02 #1: filter the feed by city. ORG-01 #3: search also matches spending styles. */
export default function PlansFeed() {
  const [city, setCity] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState<string | null>(null);
  const extras = extrasStore.useSnapshot().plans;
  const { session } = useSession();
  const me = session?.user.id ?? '';
  const {
    data: feed,
    error,
    loading,
    reload,
  } = useLoad(
    useCallback(async () => {
      const [plans, mine] = await Promise.all([listPublishedPlans(), getMyInterests(me)]);
      // STU-04 #1
      const shared = await sharedInterestsByPlan(
        plans.map((p) => p.id),
        mine,
        me,
      );
      return { plans, mine, shared };
    }, [me]),
  );
  const data = feed?.plans;

  const cities = useMemo(() => [...new Set((data ?? []).map((plan) => plan.city))].sort(), [data]);
  const words = search.trim().toLowerCase();
  const plans = (data ?? [])
    .filter((plan) => !city || plan.city === city)
    // STU-05 #1
    .filter((plan) => !language || (plan.languages ?? []).includes(language))
    .filter((plan) => {
      if (!words) return true;
      const style = extras[plan.id]?.style;
      const text = [plan.title, plan.city, style?.label, ...(style?.options ?? []).map((o) => o.label)]
        .join(' ')
        .toLowerCase();
      return text.includes(words);
    });

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={Type.title}>Plans</Text>
        <TextField
          label="SEARCH"
          value={search}
          onChangeText={setSearch}
          placeholder="A city, a trip or what you want to spend on"
          autoCapitalize="none"
          returnKeyType="search"
        />
        {cities.length > 1 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            <Chip label="All cities" selected={!city} onPress={() => setCity(null)} />
            {cities.map((name) => (
              <Chip key={name} label={name} selected={city === name} onPress={() => setCity(name)} />
            ))}
          </ScrollView>
        ) : null}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          <Chip label="Any language" selected={!language} onPress={() => setLanguage(null)} />
          {LANGUAGES.map((name) => (
            <Chip key={name} label={name} selected={language === name} onPress={() => setLanguage(name)} />
          ))}
        </ScrollView>
        {feed && feed.mine.length === 0 ? (
          <View style={styles.notice}>
            <Notice>Add your interests to see plans with people like you.</Notice>
            <Button label="Add my interests" variant="text" onPress={() => router.push('/profile')} />
          </View>
        ) : null}
        {loading && !data ? <Loading /> : null}
        {error ? <ErrorState message={error} onRetry={reload} /> : null}
        {data && plans.length === 0 && language && !words ? (
          <View style={styles.notice}>
            <Empty title={`No plans in ${language} yet`} body="Try another language, or see all plans." />
            <Button label="Remove the filter" variant="text" onPress={() => setLanguage(null)} />
          </View>
        ) : data && plans.length === 0 ? (
          <Empty
            title={words ? 'No plans match your search' : city ? `No plans in ${city} yet` : 'No plans yet'}
            body="When an Organizer publishes a plan, it shows here."
          />
        ) : null}
        <ExperienceCards />
        <View style={styles.list}>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} sharedInterests={feed?.shared.get(plan.id)} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.cream },
  content: { padding: Spacing.screen, gap: 16 },
  chips: { gap: 8 },
  list: { gap: 12 },
  notice: { gap: 4 },
});
