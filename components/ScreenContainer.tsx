import React from "react";
import { ScrollView, View, type ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenContainerProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  edges?: ("top" | "bottom" | "left" | "right")[];
  contentClassName?: string;
}

export function ScreenContainer({
  children,
  scrollable = false,
  edges = ["top"],
  className = "",
  contentClassName = "",
  ...rest
}: ScreenContainerProps) {
  return (
    <SafeAreaView
      edges={edges}
      className={`flex-1 bg-background ${className}`}
      {...rest}
    >
      {scrollable ? (
        <ScrollView
          className="flex-1"
          contentContainerClassName={`px-5 pb-28 pt-3 ${contentClassName}`}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={`flex-1 px-5 pt-3 ${contentClassName}`}>
          {children}
        </View>
      )}
    </SafeAreaView>
  );
}
