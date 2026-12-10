import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { Colors, Fonts, Radius, TouchTarget } from '@/constants/theme';
import { formatDay, parseIsoDate, toIsoDate } from '@/lib/plans';

type Props = {
  label: string;
  /** YYYY-MM-DD or empty. */
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Days before this one (YYYY-MM-DD) cannot be picked. */
  min?: string;
  /** The month to show when there is no value yet. */
  initialMonth?: string;
  error?: string | null;
};

const WEEKDAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
const shortFormat = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

function short(iso: string) {
  const date = parseIsoDate(iso);
  return date ? shortFormat.format(date) : iso;
}

function monthStart(iso: string | undefined) {
  const date = (iso && parseIsoDate(iso)) || new Date();
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

/** A field that opens a month calendar. Works the same on iPhone, Android and web. */
export function DateField({ label, value, onChange, placeholder = 'Choose a day', min, initialMonth, error }: Props) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(() => monthStart(value || initialMonth || min));

  function show() {
    setMonth(monthStart(value || initialMonth || min));
    setOpen(true);
  }

  const days = useMemo(() => {
    const first = (month.getDay() + 6) % 7; // Monday first
    const count = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const cells: (string | null)[] = Array.from({ length: first }, () => null);
    for (let d = 1; d <= count; d++) cells.push(toIsoDate(new Date(month.getFullYear(), month.getMonth(), d)));
    while (cells.length % 7) cells.push(null);
    return cells;
  }, [month]);

  const prevDisabled = !!min && toIsoDate(new Date(month.getFullYear(), month.getMonth(), 0)) < min;

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value ? formatDay(value) : placeholder}`}
        onPress={show}
        style={[styles.field, error ? styles.fieldError : null]}>
        <Text style={[styles.value, !value && styles.placeholder]} numberOfLines={1}>
          {value ? short(value) : placeholder}
        </Text>
        <Ionicons name="calendar-outline" size={20} color={Colors.muted} />
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)} accessibilityLabel="Close calendar">
          <Pressable style={styles.sheet} onPress={() => {}}>
            <View style={styles.header}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                disabled={prevDisabled}
                onPress={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
                style={[styles.arrow, prevDisabled && styles.disabled]}>
                <Ionicons name="chevron-back" size={22} color={Colors.ink} />
              </Pressable>
              <Text style={styles.month}>{monthFormat.format(month)}</Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Next month"
                onPress={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
                style={styles.arrow}>
                <Ionicons name="chevron-forward" size={22} color={Colors.ink} />
              </Pressable>
            </View>
            <View style={styles.grid}>
              {WEEKDAYS.map((d) => (
                <Text key={d} style={styles.weekday}>
                  {d}
                </Text>
              ))}
              {days.map((iso, i) => {
                if (!iso) return <View key={`e${i}`} style={styles.cell} />;
                const disabled = !!min && iso < min;
                const selected = iso === value;
                return (
                  <Pressable
                    key={iso}
                    accessibilityRole="button"
                    accessibilityLabel={formatDay(iso)}
                    accessibilityState={{ selected, disabled }}
                    disabled={disabled}
                    onPress={() => {
                      onChange(iso);
                      setOpen(false);
                    }}
                    style={styles.cell}>
                    <View style={[styles.day, selected && styles.daySelected]}>
                      <Text style={[styles.dayText, selected && styles.dayTextSelected, disabled && styles.dayDisabled]}>
                        {Number(iso.slice(8))}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
            <View style={styles.footer}>
              {value ? (
                <Button
                  label="Clear"
                  variant="text"
                  onPress={() => {
                    onChange('');
                    setOpen(false);
                  }}
                />
              ) : (
                <View />
              )}
              <Button label="Close" variant="text" onPress={() => setOpen(false)} />
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontFamily: Fonts.bodyExtraBold, fontSize: 13, color: Colors.muted, letterSpacing: 0.3 },
  field: {
    minHeight: 48,
    borderRadius: Radius.sm,
    borderWidth: 1.5,
    borderColor: Colors.fieldBorder,
    backgroundColor: Colors.white,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fieldError: { borderColor: Colors.ciStoRed },
  value: { flex: 1, fontFamily: Fonts.body, fontSize: 16, color: Colors.ink },
  placeholder: { color: Colors.muted },
  error: { fontFamily: Fonts.bodyBold, fontSize: 13, color: Colors.ciStoRed },
  backdrop: { flex: 1, backgroundColor: 'rgba(22,19,29,0.45)', justifyContent: 'center', padding: 20 },
  sheet: { backgroundColor: Colors.white, borderRadius: Radius.lg, padding: 16, gap: 8, maxWidth: 400, width: '100%', alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: {
    width: TouchTarget,
    height: TouchTarget,
    borderRadius: TouchTarget / 2,
    backgroundColor: Colors.surface2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.35 },
  month: { fontFamily: Fonts.bodyExtraBold, fontSize: 17, color: Colors.ink },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  weekday: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    fontFamily: Fonts.bodyBold,
    fontSize: 13,
    color: Colors.muted,
    paddingVertical: 6,
  },
  cell: { width: `${100 / 7}%`, height: TouchTarget, alignItems: 'center', justifyContent: 'center' },
  day: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  daySelected: { backgroundColor: Colors.ink },
  dayText: { fontFamily: Fonts.bodyBold, fontSize: 15, color: Colors.ink },
  dayTextSelected: { color: Colors.white },
  dayDisabled: { color: Colors.line },
  footer: { flexDirection: 'row', justifyContent: 'space-between' },
});
