"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { dealers } from "@/content/media";
import { indianStates } from "@/content/enquiry";
import { ButtonLink } from "@/components/ui";

export function DealerFinder() {
  const [state, setState] = useState("");
  const [searched, setSearched] = useState(false);
  const matches = dealers.filter((d) => d.state === state);

  return (
    <div className="rounded-lg border border-gel-300 bg-white p-5 sm:p-8">
      <form
        className="flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => {
          e.preventDefault();
          if (state) setSearched(true);
        }}
      >
        <div className="flex-1">
          <label htmlFor="dealer-state" className="field-label">Your state</label>
          <select
            id="dealer-state"
            className="field"
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setSearched(false);
            }}
          >
            <option value="">Choose a state</option>
            {indianStates.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={!state} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-drip-600 px-5 font-semibold text-white hover:bg-drip-700 disabled:cursor-not-allowed disabled:opacity-60">
          <MapPin aria-hidden className="size-4" /> Find dealers
        </button>
      </form>

      <div aria-live="polite" className="mt-6">
        {searched && matches.length > 0 && (
          <ul className="divide-y divide-gel-200 border-y border-gel-200">
            {matches.map((d) => (
              <li key={d.name} className="py-4">
                <p className="font-semibold">{d.name}</p>
                <p className="text-basalt-600">{d.district}, {d.state}</p>
                <a className="link" href={`tel:${d.phone}`}>{d.phone}</a>
              </li>
            ))}
          </ul>
        )}
        {searched && matches.length === 0 && (
          <div className="rounded-md bg-gel-100 p-5">
            <p className="font-semibold">No authorised dealers are listed for {state} yet.</p>
            <p className="mt-1 text-basalt-600">Send your district and requirement, and Sarovar will connect you with the nearest supply point or supply you directly.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ButtonLink href={`/contact/?type=quote&state=${encodeURIComponent(state)}`}>Ask Sarovar for supply</ButtonLink>
              <ButtonLink variant="secondary" href={`/partners/apply/?partnerType=agri-dealer&state=${encodeURIComponent(state)}`}>Become the dealer for {state}</ButtonLink>
            </div>
          </div>
        )}
        {!searched && <p className="text-basalt-500">Choose your state to see authorised dealers near you.</p>}
      </div>
    </div>
  );
}
