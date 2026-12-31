
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-white">
      <iframe
        src={`${import.meta.env.BASE_URL}howarezmyet.html#portfolio.html`}
        title="HOWAREZMYET — أعمالي"
        className="block h-full w-full border-0"
      />
    </div>
  );
}
