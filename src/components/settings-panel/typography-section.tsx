import { FontSelect } from "@/components/settings-panel/font-select";
import { SectionLabel } from "@/components/settings-panel/section-label";
import { SliderRow } from "@/components/settings-panel/slider-row";
import {
  BODY_FONTS,
  CODE_FONTS,
  FONT_SIZE_MAX,
  FONT_SIZE_MIN,
  HEADING_FONTS,
  MEASURE_MAX,
  MEASURE_MIN,
  MEASURE_STEP,
} from "@/constants/settings";
import type { Settings } from "@/types/settings";

export interface TypographySectionProps {
  settings: Settings;
  onChange: (patch: Partial<Settings>) => void;
}

export function TypographySection({
  settings,
  onChange,
}: TypographySectionProps) {
  return (
    <section>
      <SectionLabel>Typography</SectionLabel>

      <FontSelect
        label="Body"
        value={settings.fontBody}
        options={BODY_FONTS}
        onChange={(value) =>
          onChange({ fontBody: value as Settings["fontBody"] })
        }
      />

      <FontSelect
        label="Headings"
        value={settings.fontHeading}
        options={HEADING_FONTS}
        onChange={(value) =>
          onChange({ fontHeading: value as Settings["fontHeading"] })
        }
      />

      <FontSelect
        label="Code"
        value={settings.fontCode}
        options={CODE_FONTS}
        onChange={(value) =>
          onChange({ fontCode: value as Settings["fontCode"] })
        }
      />

      <SliderRow
        label="Text size"
        value={settings.fontSize}
        min={FONT_SIZE_MIN}
        max={FONT_SIZE_MAX}
        step={1}
        onChange={(fontSize) => onChange({ fontSize })}
      />

      <SliderRow
        label="Width"
        value={settings.measure}
        min={MEASURE_MIN}
        max={MEASURE_MAX}
        step={MEASURE_STEP}
        onChange={(measure) => onChange({ measure })}
      />
    </section>
  );
}
