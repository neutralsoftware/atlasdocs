import { permanentRedirect } from "next/navigation";

export const latest = "beta2";

export default function ToLatest() {
    permanentRedirect(`/${latest}`);
}
