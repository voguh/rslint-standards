import standards from "@voguh/oxlint-standards";
import standardsFormatter from "@voguh/oxlint-standards/formatter";
import standardsJest from "@voguh/oxlint-standards/jest";
import standardsReact from "@voguh/oxlint-standards/react";
import standardsTypescript from "@voguh/oxlint-standards/typescript";
import { defineConfig } from "oxlint";

export default defineConfig({
    extends: [standards, standardsTypescript, standardsReact, standardsFormatter, standardsJest],
    settings: { react: { version: "19" } }
});
