import { useCallback, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Chip } from '@/components/chip';
import { PlanCard } from '@/components/plan-card';
import { Empty, ErrorState, Loading } from '@/components/state';
import { Colors, Spacing } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { listPublishedPlans } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';

/** Plans feed. STU-02 #1: filter the feed by city. */
export default function PlansFeed() {
  const [city, setCity] = useState<string | null>(null);
  const { data, error, loading, reload } = useLoad(useCallback(() => listPublishedPlans(), []));

  const cities = useMemo(
    () => [...new Set((data ?? []).map((plan) => plan.city))].sort(),
    [data],
  );
  const plans = (data ?? []).filter((plan) => !city || plan.city === city);

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={Type.title}>Plans</Text>
        {cities.length > 1 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
            <Chip label="All cities" selected={!city} onPress={() => setCity(null)} />
            {cities.map((name) => (
              <Chip key={name} label={name} selected={city === name} onPress={() => setCity(name)} />
            ))}
          </ScrollView>
        ) : null}
        {loading && !data ? <Loading /> : null}
        {error ? <ErrorState message={error} onRetry={reload} /> : null}
        {data && plans.length === 0 ? (
          <Empty
            title={city ? `No plans in ${city} yet` : 'No plans yet'}
            body="When an Organizer publishes a plan, it shows here."
          />
        ) : null}
        <View style={styles.list}>
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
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
});
