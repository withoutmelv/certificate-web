type SettingsListProps = {
  title: string;
  items: Array<{ id: string; name: string }>;
};

export function SettingsList({ title, items }: SettingsListProps) {
  return (
    <section className="settings-card">
      <h2>{title}</h2>
      <ul className="settings-list">
        {items.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
    </section>
  );
}
