import { properties } from "@/utils/properties";

export default function PropertyList({ bounds }) {
  const visibleProperties = bounds
    ? properties.filter((p) => bounds.contains([p.lat, p.lng]))
    : properties;

  return (
    <div>
      <h2>Properties in View</h2>
      <ul>
        {visibleProperties.map((p) => (
          <li key={p.id}>
            <strong>{p.title}</strong> - ${p.price.toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
}