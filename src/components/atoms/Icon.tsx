const paths = {
  sun: "M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19m11-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  moon: "M20.5 15A8.5 8.5 0 0 1 9 3.5 8.5 8.5 0 1 0 20.5 15Z",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2 8 6 8-6",
  linkedin: "M5 9v10m0-14v.1M10 19V9m0 4a4 4 0 0 1 8 0v6",
  github: "M9 19c-3 .9-3-1.5-4.5-2m9.5 5v-3.3c0-.9.3-1.5.7-1.8 2.2-.2 4.6-1.1 4.6-5A3.9 3.9 0 0 0 18.2 9a3.7 3.7 0 0 0-.1-2.9s-.9-.3-3 1.1a11.5 11.5 0 0 0-6 0C7 5.8 6.1 6.1 6.1 6.1A3.7 3.7 0 0 0 6 9a3.9 3.9 0 0 0-1.1 2.9c0 3.9 2.4 4.8 4.6 5 .4.3.7.9.7 1.8V22",
  standards: "M3 12h4l2-5 4 10 2-5h6",
  code: "m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18",
  database: "M4 6v12c0 2 3.6 3 8 3s8-1 8-3V6m-16 6c0 2 3.6 3 8 3s8-1 8-3M20 6c0 2-3.6 3-8 3S4 8 4 6s3.6-3 8-3 8 1 8 3Z",
  shield: "M12 22s7-4 7-10V5l-7-3-7 3v7c0 6 7 10 7 10Zm-3-10 2 2 4-5",
  tools: "M5 4h14v16H5zM8 9l2 2-2 2m5 1h3",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  close: "m6 6 12 12M18 6 6 18",
};

export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
