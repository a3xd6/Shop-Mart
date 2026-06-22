import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar/page"
import { Toaster } from "react-hot-toast"
import CartContextProvider from "@/components/context/CartContext"
import WishlistContextProvider from "@/components/context/WishlistContext"
import SessionProvider from "@/components/providers/SessionProvider"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ShopMart — Quality Products, Fast Shipping",
  description: "Discover the latest technology, fashion, and lifestyle products at ShopMart.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SessionProvider>
          <CartContextProvider>
            <WishlistContextProvider>
              <Navbar />
              <main className="container mx-auto px-4 min-h-screen">
                <Toaster position="top-right" />
                {children}
              </main>
              <footer className="bg-gray-900 text-gray-300 mt-16">
                <div className="container mx-auto px-4 py-12">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                      <h3 className="text-white font-bold text-lg mb-4">ShopMart</h3>
                      <p className="text-sm text-gray-400">Quality products, fast shipping, excellent customer service.</p>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-3">Shop</h4>
                      <ul className="space-y-2 text-sm">
                        <li><a href="/products" className="hover:text-white transition-colors">All Products</a></li>
                        <li><a href="/categories" className="hover:text-white transition-colors">Categories</a></li>
                        <li><a href="/brands" className="hover:text-white transition-colors">Brands</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-3">Account</h4>
                      <ul className="space-y-2 text-sm">
                        <li><a href="/profile" className="hover:text-white transition-colors">My Profile</a></li>
                        <li><a href="/orders" className="hover:text-white transition-colors">My Orders</a></li>
                        <li><a href="/wishlist" className="hover:text-white transition-colors">Wishlist</a></li>
                        <li><a href="/cart" className="hover:text-white transition-colors">Cart</a></li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-3">Contact</h4>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li>123 Shop Street</li>
                        <li>October City, Egypt</li>
                        <li>+20 01093333333</li>
                        <li>support@shopmart.com</li>
                      </ul>
                    </div>
                  </div>
                  <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
                    © 2024 ShopMart. All rights reserved.
                  </div>
                </div>
              </footer>
            </WishlistContextProvider>
          </CartContextProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
