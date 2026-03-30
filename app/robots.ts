export const dynamic = 'force-static'
import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*', // بنسمح لكل محركات البحث (جوجل، بينج، الخ) إنهم يدخلوا
      allow: '/',     // بنسمح لهم يأرشفوا كل الموقع
      disallow: '/private/', // لو عندك فولدر أو لوحة تحكم مش عايزها تظهر في جوجل
    },
    // هنا بنقول لجوجل "دي الخريطة بتاعتي اقرأها"
    sitemap: 'https://bezaverse.com/sitemap.xml', 
  }
}