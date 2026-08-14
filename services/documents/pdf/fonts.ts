import path from "path";
import { Font } from "@react-pdf/renderer";

/**
 * IBM Plex Sans Arabic font registration for React-PDF.
 *
 * React-PDF renders on the server (Node), so `Font.register` needs either:
 *   a) a local filesystem path to a .ttf/.otf file, or
 *   b) a remote URL that Node can fetch at render time.
 *
 * Local files are strongly recommended for production: they remove a
 * runtime network dependency (no fetch-on-every-PDF), avoid CDN rate
 * limits/downtime, and guarantee reproducible output.
 *
 * Steps:
 *  1. Download the IBM Plex Sans Arabic TTFs from the official repo:
 *     https://github.com/IBM/plex/tree/main/IBM-Plex-Sans-Arabic/fonts/complete/ttf
 *  2. Place them under: public/fonts/ibm-plex-sans-arabic/
 *     - IBMPlexSansArabic-Regular.ttf
 *     - IBMPlexSansArabic-Medium.ttf
 *     - IBMPlexSansArabic-SemiBold.ttf
 *     - IBMPlexSansArabic-Bold.ttf
 *  3. Call `registerReportFonts()` once before rendering (see
 *     renderTreatmentReport.ts).
 *
 * If you'd rather not vendor the files, swap `src: localPath(...)` for a
 * remote URL, e.g. a jsDelivr mirror of the same repo. That works with
 * React-PDF too, but adds a network round-trip (and a failure point) to
 * every PDF generation.
 */

const FONT_FAMILY = "IBM Plex Sans Arabic";

function localPath(fileName: string) {
    return path.join(
        process.cwd(),
        "public",
        "fonts",
        "ibm-plex-sans-arabic",
        fileName,
    );
}

let fontsRegistered = false;

export function registerReportFonts(): void {
    if (fontsRegistered) return;

    Font.register({
        family: FONT_FAMILY,
        fonts: [
            {
                src: localPath("IBMPlexSansArabic-Regular.ttf"),
                fontWeight: 400,
            },
            { src: localPath("IBMPlexSansArabic-Medium.ttf"), fontWeight: 500 },
            {
                src: localPath("IBMPlexSansArabic-SemiBold.ttf"),
                fontWeight: 600,
            },
            { src: localPath("IBMPlexSansArabic-Bold.ttf"), fontWeight: 700 },
        ],
    });

    // React-PDF's default hyphenation engine is built for Latin scripts and
    // will chop Arabic words at arbitrary byte offsets when a line is tight.
    // Returning the word unmodified disables hyphenation entirely.
    Font.registerHyphenationCallback((word) => [word]);

    fontsRegistered = true;
}

export const reportFontFamily = FONT_FAMILY;
