import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text } from 'react-native';

import { Button } from '@/components/button';
import { Screen } from '@/components/screen';
import { Loading } from '@/components/state';
import { Type } from '@/constants/typography';
import { addByCode } from '@/lib/cerchia';

/** Opens from a shared link: ci-sto://add/<code>. Adds the person to the Cerchia. */
export default function AddByLink() {
  const { code } = useLocalSearchParams<{ code: string }>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    addByCode(code)
      .then((id) => router.replace({ pathname: '/person/[id]', params: { id } }))
      .catch((e) => setError(e instanceof Error && e.message ? e.message : 'This code does not work.'));
  }, [code]);

  return (
    <Screen>
      {error ? (
        <>
          <Text style={Type.title}>Could not add</Text>
          <Text style={Type.body}>{error}</Text>
          <Button label="Go to Cerchia" onPress={() => router.replace('/cerchia')} />
        </>
      ) : (
        <Loading />
      )}
    </Screen>
  );
}
