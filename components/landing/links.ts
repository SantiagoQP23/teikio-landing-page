const whatsappNumber =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "593987654321";

export const appLink = process.env.NEXT_PUBLIC_APP_URL || "#";

export const whatsappDemoLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola, quiero solicitar una demo de Teikio")}`;

export const whatsappLink = `https://wa.me/${whatsappNumber}`;

export const testersGroupLink =
  process.env.NEXT_PUBLIC_TESTERS_GROUP_URL ||
  "https://groups.google.com/g/teikio-testing";

export const playTestingLink =
  process.env.NEXT_PUBLIC_PLAY_TESTING_URL ||
  "https://play.google.com/apps/testing/com.teikio.app";

export const playStoreLink =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ||
  "https://play.google.com/store/apps/details?id=com.teikio.app";
