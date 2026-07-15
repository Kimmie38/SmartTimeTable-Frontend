import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { Clock, MapPin, User, FileText, Image as ImageIcon, Inbox } from "lucide-react-native";
import { useAppStore } from "@/utils/appStore";
import { colors, font } from "@/utils/theme";
import { Card, EmptyState } from "@/components/ui/UI";

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { history } = useAppStore();

  const HistoryCard = ({ item }) => (
    <Card style={{ marginBottom: 14 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <View style={{ flex: 1, minWidth: 0, marginRight: 10 }}>
          <Text style={{ fontSize: 11.5, fontFamily: font.semibold, color: colors.muted, marginBottom: 4 }}>
            {formatDate(item.date)}
          </Text>
          <Text style={{ fontSize: 15.5, fontFamily: font.semibold, color: colors.ink }}>
            {item.courseCode} · {item.courseTitle}
          </Text>
        </View>
        <View
          style={{
            backgroundColor: colors.infoBg,
            borderRadius: 999,
            paddingHorizontal: 10,
            paddingVertical: 4,
            flexShrink: 0,
          }}
        >
          <Text style={{ fontSize: 10.5, fontFamily: font.semibold, color: colors.info }}>Completed</Text>
        </View>
      </View>

      <View style={{ gap: 7 }}>
        <Row icon={User} text={item.lecturerName} />
        <Row icon={MapPin} text={item.venue} />
        <Row icon={Clock} text={`${item.startTime} - ${item.endTime}`} />
      </View>

      {item.attachment ? (
        <TouchableOpacity
          style={{
            marginTop: 14,
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            backgroundColor: colors.backgroundAlt,
            borderRadius: 10,
            padding: 10,
            borderWidth: 1,
            borderColor: colors.border,
          }}
        >
          <View
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              backgroundColor: item.attachment.type === "pdf" ? colors.dangerBg : colors.primaryLight,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {item.attachment.type === "pdf" ? (
              <FileText size={16} color={colors.danger} />
            ) : (
              <ImageIcon size={16} color={colors.primary} />
            )}
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 12.5, fontFamily: font.medium, color: colors.ink }} numberOfLines={1}>
              {item.attachment.name}
            </Text>
            <Text style={{ fontSize: 11, fontFamily: font.regular, color: colors.muted }}>
              Uploaded by admin · Tap to view
            </Text>
          </View>
        </TouchableOpacity>
      ) : null}
    </Card>
  );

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
          Lecture History
        </Text>
        <Text style={{ fontSize: 13, color: colors.muted, fontFamily: font.regular, marginTop: 4 }}>
          Completed lectures with notes uploaded by your admin.
        </Text>
      </View>

      <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 110 }}>
        {history.length > 0 ? (
          history.map((item) => <HistoryCard key={item.id} item={item} />)
        ) : (
          <EmptyState icon={Inbox} title="No history yet" subtitle="Completed lectures will show up here." />
        )}
      </ScrollView>
    </View>
  );
}

function Row({ icon: Icon, text }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Icon size={13} color={colors.muted} />
      <Text style={{ fontSize: 13, color: colors.body, fontFamily: font.regular }}>{text}</Text>
    </View>
  );
}

function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
}
