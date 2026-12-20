import { prisma } from "./prisma";

export async function getAnnouncementSettings() {
  try {
    const rows = await prisma.cmsSetting.findMany({
      where: {
        key: { in: ["announcement_enabled", "announcement_text", "announcement_link"] },
      },
    });
    const map = new Map(rows.map((r) => [r.key, r.value]));
    return {
      enabled: map.get("announcement_enabled") !== "false",
      text:
        map.get("announcement_text") ??
        "Now accepting early enquiries for Recorded Courses & 1:1 Live Mentoring — International UK, US & AU timezones supported.",
      link: map.get("announcement_link") ?? "/live-tuition",
    };
  } catch {
    return { enabled: false, text: "", link: "/live-tuition" };
  }
}
