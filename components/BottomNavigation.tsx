import React from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import type { Tabs } from "expo-router";
import * as Haptics from "expo-haptics";
import { COLORS, TAB_ITEMS, TRANSLATIONS } from "@/constants";
import { useUserStore } from "@/store";

type CustomTabBarProps = Parameters<
  NonNullable<React.ComponentProps<typeof Tabs>["tabBar"]>
>[0];

export function BottomNavigation({
  state,
  emitter,
  navigateToTab,
  insets,
}: CustomTabBarProps) {
  const language = useUserStore((state) => state.preferences.language ?? "en");
  const tabLabels = TRANSLATIONS[language].tabs;
  const bottomPadding = Math.max(insets.bottom, 10);

  return (
    <View
      className="border-t border-border bg-surface px-2 pt-2"
      style={{
        paddingBottom: bottomPadding,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 16,
      }}
    >
      <View className="flex-row items-center justify-around">
        {state.routes.map((route, index) => {
          const tabConfig = TAB_ITEMS.find((item) => item.name === route.name);
          if (!tabConfig) return null;

          const isFocused = state.index === index;

          const handlePress = () => {
            if (Platform.OS !== "web") {
              Haptics.selectionAsync().catch(() => {});
            }

            const event = emitter.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          const handleLongPress = () => {
            emitter.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={tabConfig.label}
              onPress={handlePress}
              onLongPress={handleLongPress}
              className="flex-1 items-center justify-center py-1"
            >
              <View
                className={`mb-1 items-center justify-center rounded-full px-4 py-1.5 ${
                  isFocused ? "bg-accent/15" : "bg-transparent"
                }`}
              >
                <Ionicons
                  name={isFocused ? tabConfig.activeIcon : tabConfig.inactiveIcon}
                  size={21}
                  color={isFocused ? COLORS.accent : COLORS.textMuted}
                />
              </View>
              <Text
                className={`text-[11px] font-semibold ${
                  isFocused ? "text-accent" : "text-txt-muted"
                }`}
              >
                {tabLabels[tabConfig.name]}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
