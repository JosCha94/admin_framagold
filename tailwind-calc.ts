import type { PluginCreator } from "tailwindcss/types/config";

function valueCreator(value: string, important = false) {
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return value;
  return `calc(${numValue} * clamp(0px, 100vw, 1440px) / var(--width-base))${
    important ? " !important" : ""
  }`;
}

export const calcPlugin: PluginCreator = ({ matchUtilities, addUtilities }) => {
  addUtilities({
    ".leading-normal": {
      lineHeight: "normal",
    },
  });
  return matchUtilities(
    {
      w: (value) => ({
        width: valueCreator(value),
      }),
      h: (value) => ({
        height: valueCreator(value),
      }),
      "min-w": (value) => ({
        minWidth: valueCreator(value),
      }),
      "max-w": (value) => ({
        maxWidth: valueCreator(value),
      }),
      "min-h": (value) => ({
        minHeight: valueCreator(value),
      }),
      "max-h": (value) => ({
        maxHeight: valueCreator(value),
      }),
      p: (value) => ({
        padding: valueCreator(value),
      }),
      px: (value) => ({
        paddingLeft: valueCreator(value),
        paddingRight: valueCreator(value),
      }),
      py: (value) => ({
        paddingTop: valueCreator(value),
        paddingBottom: valueCreator(value),
      }),
      pt: (value) => ({
        paddingTop: valueCreator(value),
      }),
      pb: (value) => ({
        paddingBottom: valueCreator(value),
      }),
      pl: (value) => ({
        paddingLeft: valueCreator(value),
      }),
      pr: (value) => ({
        paddingRight: valueCreator(value),
      }),
      m: (value) => ({
        margin: valueCreator(value),
      }),
      mx: (value) => ({
        marginLeft: valueCreator(value),
        marginRight: valueCreator(value),
      }),
      my: (value) => ({
        marginTop: valueCreator(value),
        marginBottom: valueCreator(value),
      }),
      mt: (value) => ({
        marginTop: valueCreator(value),
      }),
      mb: (value) => ({
        marginBottom: valueCreator(value),
      }),
      ml: (value) => ({
        marginLeft: valueCreator(value),
      }),
      mr: (value) => ({
        marginRight: valueCreator(value),
      }),
      text: (value) => ({
        fontSize: valueCreator(value),
      }),
      leading: (value) => ({
        lineHeight: valueCreator(value),
      }),
      gap: (value) => ({
        gap: valueCreator(value),
      }),
      "gap-x": (value) => ({
        columnGap: valueCreator(value),
      }),
      "gap-y": (value) => ({
        rowGap: valueCreator(value),
      }),
      rounded: (value) => ({
        borderRadius: valueCreator(value),
      }),
      size: (value) => ({
        width: valueCreator(value),
        height: valueCreator(value),
      }),
      top: (value) => ({
        top: valueCreator(value),
      }),
      bottom: (value) => ({
        bottom: valueCreator(value),
      }),
      left: (value) => ({
        left: valueCreator(value),
      }),
      right: (value) => ({
        right: valueCreator(value),
      }),
      inset: (value) => ({
        top: valueCreator(value),
        right: valueCreator(value),
        bottom: valueCreator(value),
        left: valueCreator(value),
      }),
      translate: (value) => ({
        transform: `translateX(${valueCreator(
          value
        )}) translateY(${valueCreator(value)})`,
      }),
      "translate-x": (value) => ({
        transform: `translateX(${valueCreator(value)})`,
      }),
      "translate-y": (value) => ({
        transform: `translateY(${valueCreator(value)})`,
      }),
      tracking: (value) => ({
        letterSpacing: valueCreator(value),
      }),
      "word-spacing": (value) => ({
        wordSpacing: valueCreator(value),
      }),
      "border-w": (value) => ({
        borderWidth: valueCreator(value),
      }),
      "border-t": (value) => ({
        borderTopWidth: valueCreator(value),
      }),
      "border-r": (value) => ({
        borderRightWidth: valueCreator(value),
      }),
      "border-b": (value) => ({
        borderBottomWidth: valueCreator(value),
      }),
      "border-l": (value) => ({
        borderLeftWidth: valueCreator(value),
      }),
      "outline-offset": (value) => ({
        outlineOffset: valueCreator(value),
      }),
      "flex-basis": (value) => ({
        flexBasis: valueCreator(value),
      }),
      "grid-gap": (value) => ({
        gridGap: valueCreator(value),
      }),
      "col-gap": (value) => ({
        columnGap: valueCreator(value),
      }),
      "row-gap": (value) => ({
        rowGap: valueCreator(value),
      }),
    },
    {
      values: (() => {
        const max = 1920;
        const vals: Record<string, string> = {};
        for (let i = 0; i < max; i++) {
          vals[i] = String(i);
        }
        return vals;
      })(),
      supportsNegativeValues: false,
      type: "number",
    }
  );
};
