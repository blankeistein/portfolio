export default function IconWave({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em">
      <path d="M8.5 4.5C8.5 3.67 9.17 3 10 3s1.5.67 1.5 1.5v6.5l1.5-2.5c.4-.69 1.28-.93 1.97-.53.69.4.93 1.28.53 1.97L13 14c-.83 1.44-2.37 2.5-4 2.5-2.76 0-5-2.24-5-5V8c0-.83.67-1.5 1.5-1.5S7 7.17 7 8v2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.5 4.5V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 3v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
