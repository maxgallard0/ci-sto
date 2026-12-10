import { router } from 'expo-router';
import { useCallback } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BackButton } from '@/components/back-button';
import { Button } from '@/components/button';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { ErrorState, Loading } from '@/components/state';
import { TextField } from '@/components/text-field';
import { Colors, Fonts, Radius } from '@/constants/theme';
import { Type } from '@/constants/typography';
import { formatDateRange, formatPrice, listPublishedPlans } from '@/lib/plans';
import { useLoad } from '@/lib/use-load';
import { extrasStore } from '@/preview/plan-extras';

function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/profile');
}

/** PAR-02: a Partner makes offers for student trips and sees how many people joined. */
export default function PartnerHome() {
  const { offers, partnerName } = extrasStore.useSnapshot();
  const { data, error, loading, reload } = useLoad(useCallback(() => listPublishedPlans(), []));
  const plans = new Map((data ?? []).map((p) => [p.id, p]));

  return (
    <Screen
      footer={<Button label="Make an offer" onPress={() => router.push('/partner/offer')} />}>
      <BackButton onPress={goBack} />
      <PreviewBanner note="This is how a Partner will see Ci sto. Offers are examples and are not saved." />
      <Text style={Type.title}>Partner</Text>
      <TextField
        label="YOUR BUSINESS"
        value={partnerName}
        onChangeText={(v) => extrasStore.set((s) => ({ ...s, partnerName: v }))}
        placeholder="Hostel Alpina"
        maxLength={60}
      />
      <Text style={styles.section}>Your offers · {offers.length}</Text>
      {loading && !data ? <Loading /> : null}
      {error ? <ErrorState message={error} onRetry={reload} /> : null}
      {offers.length === 0 ? (
        <Text style={Type.body}>Make an offer for a student trip. Students see it on the trip page.</Text>
      ) : null}
      {offers.map((o) => {
        const plan = plans.get(o.planId);
        const joined = plan?.going_count ?? 0;
        const missing = o.minPeople ? o.minPeople - joined : 0;
        return (
          <View key={o.id} style={styles.card}>
            <Text style={styles.meta}>
              {o.planTitle}
              {plan ? ` · ${formatDateRange(plan.starts_on, plan.ends_on)}` : ''}
            </Text>
            <Text style={styles.title}>{o.title}</Text>
            <Text style={styles.strong}>{formatPrice(o.priceCents)} per person</Text>
            <Text style={styles.big}>
              {joined} {joined === 1 ? 'person' : 'people'} joined
            </Text>
            {o.minPeople ? (
              <Text style={missing > 0 ? styles.warn : styles.success}>
                {missing > 0
                  ? `Minimum not reached: ${missing} more ${missing === 1 ? 'person' : 'people'} needed (minimum ${o.minPeople})`
                  : `Minimum reached (${o.minPeople})`}
              </Text>
            ) : null}
            <Button
              label="Remove offer"
              variant="text"
              onPress={() => extrasStore.set((s) => ({ ...s, offers: s.offers.filter((x) => x.id !== o.id) }))}
            />
          </View>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: { fontFamily: Fonts.bodyExtraBold, fontSize: 18, color: Colors.ink, marginTop: 8 },
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: Colors.line,
    padding: 16,
    gap: 6,
  },
  title: { fontFamily: Fonts.bodyExtraBold, fontSize: 19, color: Colors.ink },
  strong: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  meta: { fontFamily: Fonts.body, fontSize: 14, color: Colors.muted },
  big: { fontFamily: Fonts.display, fontSize: 26, color: Colors.ink, marginTop: 4 },
  success: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.success },
  warn: { fontFamily: Fonts.bodyBold, fontSize: 14, color: Colors.ink },
});
