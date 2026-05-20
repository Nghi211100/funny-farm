import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SideRail } from './SideRail';
import { GameHud } from './GameHud';
import { colors } from '../theme/colors';

interface Props {
  children: ReactNode;
  showHud?: boolean;
}

export function MainShell({ children, showHud = true }: Props) {
  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'top', 'bottom']}>
      <View style={styles.row}>
        <SideRail />
        <View style={styles.main}>
          {showHud ? (
            <View style={styles.hudRow}>
              <GameHud />
            </View>
          ) : null}
          <View style={styles.content}>{children}</View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  row: { flex: 1, flexDirection: 'row' },
  main: { flex: 1 },
  hudRow: { paddingHorizontal: 12, paddingTop: 8, paddingBottom: 4 },
  content: { flex: 1, paddingHorizontal: 12, paddingBottom: 8 },
});
