import standards from "@voguh/oxlint-standards";
import standardsFormatter from "@voguh/oxlint-standards/formatter";
import { defineConfig } from "oxlint";

export default defineConfig({ extends: [standards, standardsFormatter] });
