import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text } from 'react-native';

import { Button } from '@/components/button';
import { Notice } from '@/components/notice';
import { PreviewBanner } from '@/components/preview-banner';
import { Screen } from '@/components/screen';
import { TextField } from '@/components/text-field';
import { Type } from '@/constants/typography';
import { newId, parsePrice } from '@/preview/plan-extras';
import { partnerMore } from '@/preview/partner';

/** STU-06 #1: a Partner creates a local experience. PAR-04 #1: a kit for plans at home. */
export default function NewItem() {
  const { kind } = useLocalSearchParams<{ kind: 'experience' | 'kit' }>();
  const isKit = kind === 'kit';
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [included, setIncluded] = useState('');
  const [duration, setDuration] = useState('');
  const [returnDays, setReturnDays] = useState('3');
  const [message, setMessage] = useState<string | null>(null);

  function save() {
    const cents = parsePrice(price);
    if (title.trim().length < 3) return setMessage('Write a title.');
    if (!cents) return setMessage('Write the price as a number, for example 25.');
    if (!included.trim()) return setMessage('Write what is included.');
    if (isKit) {
      if (!/^[1-9]\d?$/.test(returnDays.trim())) return setMessage('Write the days to give it back, for example 3.');
      partnerMore.set((s) => ({
        ...s,
        kits: [
          ...s.kits,
          {
            id: newId(),
            title: title.trim(),
            included: included.trim(),
            priceCents: cents,
            returnDays: Number(returnDays.trim()),
          },
        ],
      }));
    } else {
      if (!duration.trim()) return setMessage('Write how long it takes, for example "3 hours".');
      partnerMore.set((s) => ({
        ...s,
        experiences: [
          ...s.experiences,
          {
            id: newId(),
            title: title.trim(),
            priceCents: cents,
            duration: duration.trim(),
            included: included.trim(),
            requests: {},
            reviews: [],
            createdAt: new Date().toISOString(),
          },
        ],
      }));
    }
    router.back();
  }

  return (
    <Screen footer={<Button label="Publish" onPress={save} />}>
      <Button label="Cancel" variant="text" onPress={() => router.back()} />
      <PreviewBanner note="Not saved yet." />
      <Text style={Type.title}>{isKit ? 'New home kit' : 'New experience'}</Text>
      <Text style={Type.body}>
        {isKit
          ? 'Organizers add it to plans at home. You get the date, the area and how many people.'
          : 'Students who travel on their own can join it with other students.'}
      </Text>
      <TextField
        label="TITLE"
        value={title}
        onChangeText={setTitle}
        placeholder={isKit ? 'Board game night box' : 'Sunrise hike with a guide'}
        maxLength={60}
      />
      <TextField
        label={isKit ? 'PRICE (€)' : 'PRICE PER PERSON (€)'}
        value={price}
        onChangeText={setPrice}
        placeholder="25"
        keyboardType="decimal-pad"
      />
      {isKit ? null : (
        <TextField label="HOW LONG" value={duration} onChangeText={setDuration} placeholder="3 hours" maxLength={30} />
      )}
      <TextField
        label="WHAT IS INCLUDED"
        value={included}
        onChangeText={setIncluded}
        placeholder={isKit ? '3 games and snacks for 6' : 'Guide, breakfast and poles'}
        maxLength={160}
      />
      {isKit ? (
        <TextField
          label="DAYS TO GIVE IT BACK"
          value={returnDays}
          onChangeText={setReturnDays}
          placeholder="3"
          keyboardType="number-pad"
          maxLength={2}
        />
      ) : null}
      {message ? <Notice>{message}</Notice> : null}
    </Screen>
  );
}
