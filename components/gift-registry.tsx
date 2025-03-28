import Image from "next/image"

export function GiftRegistry() {
  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg border border-[#e9e1d8] shadow-sm transition-all duration-500 hover:shadow-md relative overflow-hidden">


      <div className="flex justify-center mb-6 transform transition-transform duration-500 hover:scale-105 animate-float">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/money-UwqAEMvk6oZBr3i30b57a8eMMUpiBI.png"
          alt="Money gift envelope"
          width={80}
          height={80}
          className="text-[#8a6d5d]"
          style={{
            filter: "invert(45%) sepia(12%) saturate(667%) hue-rotate(346deg) brightness(92%) contrast(89%)",
          }}
        />
      </div>

      <p className="text-[#8a6d5d] text-lg mb-4 italic relative z-10">
        "Your presence at our celebration is the greatest gift of all."
      </p>

      <p className="text-[#8a6d5d] mb-4 relative z-10">
        If you wish to honor us with a gift, we would be grateful for a contribution towards our honeymoon fund. This
        would help us create wonderful memories as we continue our journey together.
      </p>

      <p className="text-[#8a6d5d] relative z-10">
        Please know that this is entirely optional, and we are simply thankful to have you share in our special day.
      </p>
    </div>
  )
}

