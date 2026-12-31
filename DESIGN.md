# AHT Aurelia Clinic design system

- Reading: a premium clinic consultation site for prospective patients, used on mobile and desktop; light and roomy.
- The palette uses turquoise cyan (`#34FFF9`) for actions and section accents, white (`#FFFFFF`) for page surfaces, and black (`#000000`) for text and limited contrast.
- Mode: light only, because visitors are comparing treatments and completing a short form in mixed daytime environments.
- Type family: Bricolage Grotesque throughout, because its expressive proportions give Aurelia a recognisable voice while its open forms remain clear in navigation, forms, and clinical copy.
- Type scale: 11–20px UI/body, 32–44px process headings, 46–112px section/hero display using fluid `clamp()`.
- Spacing: 4px base; 8–12px inside groups, 20–48px between controls/content, 84–152px between sections.
- Radius: 0 throughout. Crisp edges suit the Swiss-editorial direction and avoid decorative card styling.
- Icons: Lucide, 1.5px stroke, used only for navigation direction and close/menu controls.
- Motion: 120–240ms for control feedback and 300–560ms for the single hero handoff; transform and opacity only.
- Reduced motion: slides become brief fades and CSS removes incidental movement.
- Photography: original AI-generated demo editorial imagery, pending replacement or approval before launch.
- Identity: the header, footer, and WhatsApp popup use the supplied Aurelia Clinic logo. The supplied standalone mark is the browser icon.
- Content rhythm: a light turquoise split hero hands directly to the white patient-evidence gallery, followed by clinic environment, an evidence-minded cost guide, treatment routes, suitability assessment, consultation standards, a five-step care journey, clinic philosophy, questions, an embedded WhatsApp assessment, and the conversion footer. This adopts the reference site's proof-to-decision sequence without copying its brand or unsupported claims.
- Patient cases: four clinic-supplied cases sit in a two-column evidence gallery; supplied posters retain their comparison crop, new raw photographs are paired and labelled before/procedure day, and no later outcome is implied where none was supplied.
- Conversion: main CTAs open the same four-field WhatsApp request dialog, while the final assessment section embeds the complete form in the page; a labelled fixed dock keeps the primary action visible on phones.
- Footer: the consultation CTA, three-step expectation setting, brand identity, and utility links form one asymmetrical closing composition.
- Exception: the lead sits near the info hue, so it is limited to branded content and the single landing-page CTA; semantic information continues to use `--info`.
- Exception: Oxford measures 57–58% neutral because real photography and clinic-supplied proof artwork contribute skin, room, and blue pixels; CSS surfaces still use only neutral and turquoise roles.
- Exception: the full marketing page and booking dialog use ten measured font sizes across metadata, body, controls, and fluid display headings; each repeated role stays consistent and the larger process copy is intentionally distinct from metadata.

## Nov 2026 restructure (supersedes the layout, radius and photography notes above)

- Layout mirrors the qhtgurgaon.com landing page section-for-section (hero with result slider → patient videos → patient photos → cost → assessment form → stats band → social proof → treatment tabs → baldness chart → why choose us → services → men's section → 5 steps → FAQs → form → about → map → footer), with the Aurelia palette.
- Buttons and cards use an 8px radius with arrow CTAs, matching the reference.
- No AI imagery is used on the page; the patient photos and videos come from the source clinic (`public/images/hrg-case-*`, `public/videos/`).
- A WhatsApp booking popup opens 5s after load, once per browser session (`components/whatsapp-popup.tsx`).
- Headline numbers live in `lib/site.ts` (`stats`) and should be confirmed by the clinic.
