"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from "@/components/ui/use-toast"
import { Toaster } from "@/components/ui/toaster"
import { submitRSVP } from "@/app/actions"

interface RSVPFormProps {
  weddingDetails: {
    brideFirstName: string
    groomFirstName: string
    rsvpEmails: {
      primary: string
      cc: string
    }
  }
  buttonVariant?: "default" | "primary"
}

export function RSVPForm({ weddingDetails, buttonVariant = "default" }: RSVPFormProps) {
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    attending: "yes",
    guestCount: "1",
    dietaryRestrictions: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRadioChange = (value: string) => {
    setFormData((prev) => ({ ...prev, attending: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Prepare the data for the server action
      const dataToSubmit = {
        ...formData,
        couple: `${weddingDetails.brideFirstName} & ${weddingDetails.groomFirstName}`,
      }

      // Call the server action to submit the RSVP
      const result = await submitRSVP(dataToSubmit)

      if (result.success) {
        // Show success message
        toast({
          title: "Confirmation Submitted!",
          description: result.message,
        })

        // Reset form and close dialog
        setFormData({
          name: "",
          attending: "yes",
          guestCount: "1",
          dietaryRestrictions: "",
          message: "",
        })
        setOpen(false)
      } else {
        // Show error message
        toast({
          title: "Something went wrong",
          description: result.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Form submission error:", error)
      toast({
        title: "Something went wrong",
        description: "Your RSVP could not be submitted. Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className={
          buttonVariant === "primary"
            ? "bg-white text-[#8a6d5d] hover:bg-white/90"
            : "bg-white/20 backdrop-blur-sm border-white text-white hover:bg-white/30"
        }
      >
        CONFIRM NOW
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px] overflow-hidden">
          {/* Add pattern background */}
          <div className="absolute inset-0 z-0 pattern-peony-subtle"></div>

          {/* Add floating decorative elements */}
          <div className="absolute -bottom-10 -right-10 w-40 h-40 opacity-5 animate-float z-5">
            <Image
              src="https://gist.githack.com/santiagofloresh/a77393e84b8777716edb375dd867d8d3/raw/ad19e911d75fa3091148f347be7b5980ff4da0e4/peony-single.svg"
              alt=""
              width={200}
              height={200}
              className="w-full h-full"
              aria-hidden="true"
            />
          </div>

          <DialogHeader className="relative z-10">
            <DialogTitle className="text-2xl font-serif text-[#8a6d5d]">Confirmation</DialogTitle>
            <DialogDescription>
              Please let us know if you'll be joining us to celebrate our special day with{" "}
              {weddingDetails.brideFirstName} & {weddingDetails.groomFirstName}.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="bg-white/80"
                />
              </div>

              <div className="space-y-2">
                <Label>Will you be attending?</Label>
                <RadioGroup
                  defaultValue="yes"
                  value={formData.attending}
                  onValueChange={handleRadioChange}
                  className="flex space-x-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="attending-yes" />
                    <Label htmlFor="attending-yes">Yes, I'll be there</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="attending-no" />
                    <Label htmlFor="attending-no">Sorry, I can't make it</Label>
                  </div>
                </RadioGroup>
              </div>

              {formData.attending === "yes" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="guestCount">Number of Guests (including yourself)</Label>
                    <Input
                      id="guestCount"
                      name="guestCount"
                      type="number"
                      min="1"
                      max="5"
                      value={formData.guestCount}
                      onChange={handleChange}
                      className="bg-white/80"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dietaryRestrictions">Food Allergies</Label>
                    <Textarea
                      id="dietaryRestrictions"
                      name="dietaryRestrictions"
                      placeholder="Please let us know if you or your guests have any food allergies we should be aware of"
                      value={formData.dietaryRestrictions}
                      onChange={handleChange}
                      className="bg-white/80"
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="message">Message for the Couple (Optional)</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Share your wishes or thoughts"
                  value={formData.message}
                  onChange={handleChange}
                  className="bg-white/80"
                />
              </div>
            </div>

            <DialogFooter className="relative z-10">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#8a6d5d] text-white hover:bg-[#8a6d5d]/90 w-full sm:w-auto"
              >
                {isSubmitting ? "Submitting..." : "Confirm Attendance"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Toaster />
    </>
  )
}

