import { tile } from "./styles";

const offices = [
  {
    city: "Meerut, Uttar Pradesh",
    serves: "Serving Meerut and western UP",
    address: "Shyam Plaza, Baghpat Road, Meerut, U.P. 250002",
    phone: "+91 70785 88977",
    map: "Shyam Plaza, Baghpat Road, Meerut, Uttar Pradesh 250002",
  },
  {
    city: "Falna, Rajasthan",
    serves: "Serving Rajasthan and western India",
    address: "Vijay Nagar, Falna (Pali), Rajasthan 306116",
    phone: "+91 98281 60900",
    map: "Falna, Pali, Rajasthan 306116",
  },
];

/** Both offices, each with a map. */
export default function Offices() {
  return (
    <div className="grid md:grid-cols-2 gap-4 sm:gap-5">
      {offices.map((o) => (
        <div key={o.city} className={`${tile} overflow-hidden`}>
          <iframe
            title={`Map of our office in ${o.city}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(o.map)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full h-64 border-0 bg-wash"
          />
          <div className="p-6 sm:p-7">
            <h3 className="font-display text-xl sm:text-2xl font-semibold">{o.city}</h3>
            <p className="mt-1 text-sm text-muted">{o.serves}</p>
            <p className="mt-4">{o.address}</p>
            <a href={`tel:${o.phone.replaceAll(" ", "")}`} className="mt-1 inline-block py-1 font-semibold text-accent hover:underline">
              {o.phone}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
