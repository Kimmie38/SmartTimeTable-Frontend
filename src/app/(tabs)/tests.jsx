import React from "react";
import { View, Text, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Clock, MapPin, ClipboardList, GraduationCap } from "lucide-react-native";
import { useAppStore } from "@/utils/appStore";
import { colors, font } from "@/utils/theme";
import { Card, EmptyState } from "@/components/ui/UI";

export default function TestsScreen() {
  const insets = useSafeAreaInsets();
  const { tests } = useAppStore();

  const sorted = [...tests].sort((a, b) => new Date(a.date) - new Date(b.date));

  const TestCard = ({ item }) => {
    const isExam = item.type === "Exam";
    const daysLeft = getDaysLeft(item.date);
    return (
      <Card style={{ marginBottom: 14 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
          <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 10, flex: 1, minWidth: 0, marginRight: 10 }}>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 12,
                backgroundColor: isExam ? colors.dangerBg : colors.accentSoft,
                justifyContent: "center",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              {isExam ? (
                <GraduationCap size={19} color={colors.danger} />
              ) : (
                <ClipboardList size={19} color={colors.accentDark} />
              )}
            </View>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={{ fontSize: 11, fontFamily: font.semibold, color: colors.muted }}>
                {item.courseCode}
              </Text>
              <Text style={{ fontSize: 15.5, fontFamily: font.semibold, color: colors.ink, marginTop: 1 }}>
                {item.courseTitle}
              </Text>
            </View>
          </View>
          <View
            style={{
              backgroundColor: isExam ? colors.dangerBg : colors.accentSoft,
              borderRadius: 999,
              paddingHorizontal: 10,
              paddingVertical: 4,
              flexShrink: 0,
            }}
          >
            <Text
              style={{
                fontSize: 10.5,
                fontFamily: font.semibold,
                color: isExam ? colors.danger : colors.accentDark,
              }}
            >
              {item.type}
            </Text>
          </View>
        </View>

        <View style={{ marginTop: 14, gap: 8 }}>
          <Row icon={Clock} text={`${formatDate(item.date)} · ${item.startTime}`} />
          <Row icon={MapPin} text={item.venue} />
        </View>

        {item.notes ? (
          <View
            style={{
              marginTop: 12,
              backgroundColor: colors.backgroundAlt,
              borderRadius: 8,
              padding: 10,
            }}
          >
            <Text style={{ fontSize: 12.5, color: colors.body, fontFamily: font.regular, lineHeight: 18 }}>
              {item.notes}
            </Text>
          </View>
        ) : null}

        <View
          style={{
            marginTop: 12,
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: colors.divider,
          }}
        >
          <Text style={{ fontSize: 12, fontFamily: font.semibold, color: daysLeft <= 3 ? colors.danger : colors.primary }}>
            {daysLeft === 0 ? "Today" : daysLeft > 0 ? `In ${daysLeft} day${daysLeft > 1 ? "s" : ""}` : "Past"}
          </Text>
        </View>
      </Card>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="dark" />
      <View
        style={{
          backgroundColor: colors.surface,
          paddingTop: insets.top + 16,
          paddingBottom: 18,
          paddingHorizontal: 24,
          borderBottomWidth: 1,
          borderBottomColor: colors.border,
        }}
      >
        <Text style={{ fontSize: 24, fontFamily: font.bold, color: colors.ink, letterSpacing: -0.5 }}>
          Tests & Exams
        </Text>
        <Text style={{ fontSize: 13, color: colors.muted, fontFamily: font.regular, marginTop: 4 }}>
          Upcoming assessments posted by your admin.
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 110 }}>
        {sorted.length > 0 ? (
          sorted.map((item) => <TestCard key={item.id} item={item} />)
        ) : (
          <EmptyState icon={ClipboardList} title="Nothing scheduled" subtitle="Tests and exams will appear here once posted." />
        )}
      </ScrollView>
    </View>
  );
}

function Row({ icon: Icon, text }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Icon size={14} color={colors.muted} />
      <Text style={{ fontSize: 13.5, color: colors.body, fontFamily: font.regular }}>{text}</Text>
    </View>
  );
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function getDaysLeft(dateStr) {
  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.round((target - now) / (1000 * 60 * 60 * 24));
}
