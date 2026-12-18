"use client";

import { useState } from "react";
import {
  Alert,
  Button,
  Grid,
  GridCol,
  Group,
  Radio,
  SegmentedControl,
  Stack,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { IconCircleCheck } from "@tabler/icons-react";
import { EMPLOYMENT_COPY, languageLabel, type EmploymentLang } from "@/lib/employmentCopy";

type YesNo = "Yes" | "No";

const INITIAL = {
  website: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  authorizedToWork: "" as YesNo | "",
  hasTransportation: "" as YesNo | "",
  hasReferences: "" as YesNo | "",
  references: "",
  comments: "",
};

export function EmploymentForm() {
  const [lang, setLang] = useState<EmploymentLang>("en");
  const [values, setValues] = useState(INITIAL);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const copy = EMPLOYMENT_COPY[lang];

  const set =
    (key: keyof typeof INITIAL) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const setRadio = (key: "authorizedToWork" | "hasTransportation" | "hasReferences") => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value as YesNo }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlert(null);

    const required = [
      { value: values.firstName.trim(), message: copy.missingFirst },
      { value: values.lastName.trim(), message: copy.missingLast },
      { value: values.email.trim(), message: copy.missingEmail },
      { value: values.phone.trim(), message: copy.missingPhone },
      { value: values.authorizedToWork, message: copy.missingAuth },
      { value: values.hasTransportation, message: copy.missingTransport },
      { value: values.hasReferences, message: copy.missingRefs },
    ];
    const missing = required.find((r) => !r.value);
    if (missing) {
      setAlert({ type: "error", message: missing.message });
      return;
    }

    setLoading(true);
    try {
      const payload = {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        authorizedToWork: values.authorizedToWork as YesNo,
        hasTransportation: values.hasTransportation as YesNo,
        hasReferences: values.hasReferences as YesNo,
        references: values.references.trim(),
        comments: values.comments.trim(),
        language: languageLabel(lang),
        website: values.website,
      };

      const response = await fetch("/api/employment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const detail =
          typeof errorData.error === "string" ? errorData.error : copy.errorGeneric;
        throw new Error(detail);
      }

      setValues(INITIAL);
      setAlert({ type: "success", message: copy.success });
    } catch (err) {
      setAlert({
        type: "error",
        message: err instanceof Error ? err.message : copy.errorGeneric,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} lang={lang}>
      <Group justify="space-between" align="flex-start" mb="lg" gap="md" wrap="wrap">
        <Title order={2} size="h3" c="brand.8" m={0} style={{ flex: "1 1 220px" }}>
          {copy.heading}
        </Title>
        <SegmentedControl
          aria-label="Language / Idioma"
          color="brand"
          value={lang}
          onChange={(value) => setLang(value as EmploymentLang)}
          data={[
            { label: "English", value: "en" },
            { label: "Español", value: "es" },
          ]}
        />
      </Group>

      {/* Honeypot */}
      <div
        style={{
          position: "absolute",
          left: -9999,
          top: 0,
          opacity: 0,
          pointerEvents: "none",
        }}
        aria-hidden
      >
        <label htmlFor="employment-website">Website</label>
        <input
          type="text"
          id="employment-website"
          name="website"
          autoComplete="off"
          tabIndex={-1}
          value={values.website}
          onChange={set("website")}
        />
      </div>

      {alert && (
        <Alert
          color={alert.type === "success" ? "green" : "red"}
          variant="light"
          mb="md"
          onClose={() => setAlert(null)}
          withCloseButton
          title={alert.type === "success" ? copy.successTitle : undefined}
          icon={alert.type === "success" ? <IconCircleCheck size={22} /> : undefined}
          styles={
            alert.type === "success"
              ? { root: { fontSize: "var(--mantine-font-size-md)" } }
              : undefined
          }
        >
          {alert.message}
        </Alert>
      )}

      <Stack gap="md">
        <Grid>
          <GridCol span={{ base: 12, md: 6 }}>
            <TextInput
              label={copy.firstName}
              required
              autoComplete="given-name"
              value={values.firstName}
              onChange={set("firstName")}
              placeholder={copy.firstName}
            />
          </GridCol>
          <GridCol span={{ base: 12, md: 6 }}>
            <TextInput
              label={copy.lastName}
              required
              autoComplete="family-name"
              value={values.lastName}
              onChange={set("lastName")}
              placeholder={copy.lastName}
            />
          </GridCol>
        </Grid>

        <TextInput
          label={copy.email}
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={set("email")}
          placeholder="you@example.com"
        />

        <TextInput
          label={copy.phone}
          type="tel"
          required
          autoComplete="tel"
          value={values.phone}
          onChange={set("phone")}
          placeholder="123-456-7890"
        />

        <Radio.Group
          label={copy.authorized}
          required
          value={values.authorizedToWork}
          onChange={setRadio("authorizedToWork")}
        >
          <Stack gap="xs" mt="xs">
            <Radio value="Yes" label={copy.yes} />
            <Radio value="No" label={copy.no} />
          </Stack>
        </Radio.Group>

        <Radio.Group
          label={copy.transportation}
          required
          value={values.hasTransportation}
          onChange={setRadio("hasTransportation")}
        >
          <Stack gap="xs" mt="xs">
            <Radio value="Yes" label={copy.yes} />
            <Radio value="No" label={copy.no} />
          </Stack>
        </Radio.Group>

        <Radio.Group
          label={copy.hasReferences}
          required
          value={values.hasReferences}
          onChange={setRadio("hasReferences")}
        >
          <Stack gap="xs" mt="xs">
            <Radio value="Yes" label={copy.yes} />
            <Radio value="No" label={copy.no} />
          </Stack>
        </Radio.Group>

        <Textarea
          label={copy.references}
          minRows={3}
          value={values.references}
          onChange={set("references")}
          placeholder={copy.referencesPlaceholder}
        />

        <Textarea
          label={copy.comments}
          minRows={4}
          value={values.comments}
          onChange={set("comments")}
          placeholder={copy.commentsPlaceholder}
        />

        {alert && (
          <Alert
            color={alert.type === "success" ? "green" : "red"}
            variant="light"
            mb="md"
            onClose={() => setAlert(null)}
            withCloseButton
            title={alert.type === "success" ? copy.successTitle : undefined}
            icon={alert.type === "success" ? <IconCircleCheck size={22} /> : undefined}
            styles={
              alert.type === "success"
                ? { root: { fontSize: "var(--mantine-font-size-md)" } }
                : undefined
            }
          >
            {alert.message}
          </Alert>
        )}
        <Button type="submit" fullWidth size="md" loading={loading}>
          {copy.submit}
        </Button>
      </Stack>
    </form>
  );
}
