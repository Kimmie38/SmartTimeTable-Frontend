import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Clock, MapPin, CalendarX2 } from "lucide-react-native";
import { useAppStore } from "@/utils/appStore";
import { colors, font, WEEKDAYS, WEEKDAY_SHORT, getTodayName, formatFullDate } from "@/utils/theme";
import { StatusBadge, EmptyState } from "@/components/ui/UI";

export default function ScheduleScreen() {
  const insets = useSafeAreaInsets();
  const { timetable } = useAppStore();
  const today = getTodayName();
  const defaultDay = WEEKDAYS.includes(today) ? today : "Monday";
  const [selectedDay, setSelectedDay] = useState(defaultDay);

  const lectures = timetable[selectedDay] || [];

  const LectureRow = ({ lecture }) => (
    <View style={{ flexDirection: "row", paddingVertical: 14 }}>
      <View style={{ width: 76 }}>
        <Text style={{ fontSize: 12.5, fontFamily: font.semibold, color: colors.ink }}>
          {lecture.startTime}
        </Text>
        <Text style={{ fontSize: 11, color: colors.faint, fontFamily: font.regular, marginTop: 2 }}>
          {lecture.endTime}
        </Text>
      </View>
      <View
        style={{
          flex: 1,
          backgroundColor: colors.surface,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.border,
          padding: 14,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <Text style={{ fontSize: 12, fontFamily: font.semibold, color: colors.primary, flexShrink: 1, marginRight: 8 }}>
            {lecture.courseCode}
          </Text>
          <View style={{ flexShrink: 0 }}>
            <StatusBadge status={lecture.status} size="sm" />
          </View>
        </View>
        <Text style={{ fontSize: 14.5, fontFamily: font.semibold, color: colors.ink }}>
          {lecture.courseTitle}
        </Text>
        <View style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 5, marginTop: 6 }}>
          <MapPin size={12} color={colors.muted} />
          <Text style={{ fontSize: 12, color: colors.muted, fontFamily: font.regular }}>
            {lecture.venue}
          </Text>
          <Text style={{ fontSize: 12, color: colors.faint }}>·</Text>
          <Text style={{ fontSize: 12, color: colors.muted, fontFamily: font.regular, flexShrink: 1 }}>
            {lecture.lecturerName}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />
      <View
        style={{
          backgroundColor: colors.surface,
          paddingTop: insets.top + 16,
          paddingHorizontal: 24,
          paddingBottom: 4,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <Text style={{ fontSize: 24, fontFamily: font.bold, color: colors.ink, letterSpacing: -0.5, marginBottom: 4 }}>
          Weekly Schedule
        </Text>
        <Text style={{ fontSize: 13, color: colors.muted, fontFamily: font.regular, marginBottom: 18 }}>
          {formatFullDate()}
        </Text>

        <View style={{ flexDirection: "row", justifyContent: "space-between", paddingBottom: 16 }}>
          {WEEKDAYS.map((day) => {
            const active = selectedDay === day;
            const isToday = day === today;
            return (
              <TouchableOpacity
                key={day}
                onPress={() => setSelectedDay(day)}
                style={{
                  alignItems: "center",
                  paddingVertical: 8,
                  width: 56,
                  borderRadius: 12,
                  backgroundColor: active ? colors.primary : "transparent",
                }}
              >
                <Text
                  style={{
                    fontSize: 12.5,
                    fontFamily: active ? font.semibold : font.medium,
                    color: active ? colors.white : colors.muted,
                  }}
                >
                  {WEEKDAY_SHORT[day]}
                </Text>
                {isToday ? (
                  <View
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: active ? colors.accent : colors.primary,
                      marginTop: 4,
                    }}
                  />
                ) : (
                  <View style={{ height: 8 }} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 110 }}>
        {lectures.length > 0 ? (
          lectures.map((lecture) => <LectureRow key={lecture.id} lecture={lecture} />)
        ) : (
          <EmptyState
            icon={CalendarX2}
            title={`No lectures for ${selectedDay}`}
            subtitle="Nothing has been scheduled for this day yet."
          />
        )}
      </ScrollView>
    </View>
  );
}
