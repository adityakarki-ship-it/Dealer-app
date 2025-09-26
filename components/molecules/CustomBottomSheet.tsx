import BottomSheet, { BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useCallback, useMemo, useRef } from 'react';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

type Props={
    children:React.ReactNode
}

const CustomBottomSheet = ({children}:Props) => {
  // ref
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints=useMemo(()=>['50%','70%'],[])

  // callbacks
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
    <GestureHandlerRootView >
      <BottomSheet
        ref={bottomSheetRef}
        onChange={handleSheetChanges}
        snapPoints={snapPoints}
      >
        <BottomSheetView style={styles.contentContainer}>
          
            {children}
          
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
});

export default CustomBottomSheet;