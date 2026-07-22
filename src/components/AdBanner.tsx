'use client'

import { useEffect } from 'react'

interface AdBannerProps {
  slot: string
  format?: 'auto' | 'rectangle' | 'horizontal'
}

export function AdBanner({ slot, format = 'auto' }: AdBannerProps) {
  useEffect(() => {
    try {
      const adsbygoogle = (window as any).adsbygoogle || []
      adsbygoogle.push({})
    } catch {
      // ad blocker or AdSense not ready
    }
  }, [])

  const adStyle = format === 'rectangle'
    ? { display: 'block', width: '300px', height: '250px' }
    : format === 'horizontal'
    ? { display: 'block', width: '728px', height: '90px' }
    : { display: 'block' }

  return (
    <div className="my-6 flex justify-center">
      <ins
        className="adsbygoogle"
        style={adStyle}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
