import React, { useCallback } from 'react';
import { TextInput } from 'react-native';
import { SharedValue, useAnimatedRef, useAnimatedStyle, useDerivedValue } from 'react-native-reanimated';
import { SearchInput as BaseSearchInput } from '@/components/token-search/SearchInput';
import { getTokenSearchButtonWrapperStyle } from '@/components/token-search/styles';
import { useColorMode } from '@/design-system';
import { getColorValueForThemeWorklet } from '@/__swaps__/utils/swaps';
import { useUserAssetsStore } from '@/state/assets/userAssets';
import { useStoreSharedValue } from '@/state/internal/hooks/useStoreSharedValue';
import * as i18n from '@/languages';
import { useDepositContext } from '../../contexts/DepositContext';
import { NavigationSteps } from '../DepositScreen';

const SEARCH_YOUR_TOKENS_LABEL = i18n.t(i18n.l.swap.search_your_tokens);

export const SearchInput = ({ inputProgress }: { inputProgress: SharedValue<number> }) => {
  const { isDarkMode } = useColorMode();
  const searchInputRef = useAnimatedRef<TextInput>();
  const { minifiedAsset, useDepositStore } = useDepositContext();
  const isAssetSelected = useStoreSharedValue(useDepositStore, state => !!state.asset);

  const onSearchQueryChange = useUserAssetsStore(state => state.setSearchQuery);

  const handleFocusSearchWorklet = useCallback(() => {
    'worklet';
    inputProgress.value = NavigationSteps.SEARCH_FOCUSED;
  }, [inputProgress]);

  const handleExitSearchWorklet = useCallback(() => {
    'worklet';
    if (inputProgress.value === NavigationSteps.SEARCH_FOCUSED) {
      inputProgress.value = NavigationSteps.TOKEN_LIST_FOCUSED;
    } else {
      inputProgress.value = NavigationSteps.INPUT_ELEMENT_FOCUSED;
    }
  }, [inputProgress]);

  const isSearchFocused = useDerivedValue(() => inputProgress.value === NavigationSteps.SEARCH_FOCUSED);
  const isTokenListFocused = useDerivedValue(() => inputProgress.value === NavigationSteps.TOKEN_LIST_FOCUSED);
  const searchButtonStyle = useAnimatedStyle(() => ({
    color: getColorValueForThemeWorklet(minifiedAsset.value?.highContrastColor, isDarkMode),
  }));

  const searchButtonWrapperStyle = useAnimatedStyle(() => {
    return getTokenSearchButtonWrapperStyle({
      color: getColorValueForThemeWorklet(minifiedAsset.value?.highContrastColor, isDarkMode),
      isDarkMode,
    });
  });

  return (
    <BaseSearchInput
      handleExitSearchWorklet={handleExitSearchWorklet}
      handleFocusSearchWorklet={handleFocusSearchWorklet}
      onSearchQueryChange={onSearchQueryChange}
      placeholder={SEARCH_YOUR_TOKENS_LABEL}
      enablePaste={false}
      showButtonWhenNoAsset={false}
      isSearchFocused={isSearchFocused}
      isTokenListFocused={isTokenListFocused}
      searchInputRef={searchInputRef}
      isAssetSelected={isAssetSelected}
      animatedButtonStyles={{ buttonStyle: searchButtonStyle, buttonWrapperStyle: searchButtonWrapperStyle }}
    />
  );
};
