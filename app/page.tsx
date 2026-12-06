import { permanentRedirect } from "next/navigation";

export const latest = "beta3";

export default function ToLatest() {
    permanentRedirect(`/${latest}`);
}
