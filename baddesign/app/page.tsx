"use client"

import { Slider } from "@/components/ui/slider";
import { useState, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

export default function Home() {

  const [slider, setSlider] = useState<number[]>([50])
  const [isReleased, setIsReleased] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    let timer: NodeJS.Timeout

    if(step === 3 || step === 4){
      timer = setTimeout(() => {
        setStep((prev) => prev + 1)
      }, 2000)
    }

    return () => clearTimeout(timer)
  }, [step])

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

  let content

  const handleClick = () => {
    setTimeout(() => setStep(prevStep => prevStep + 1), 1000)
  }
  const handleClickTooBad = () => {
    setTimeout(() => setStep(prevStep => prevStep + 10), 1000)
  }

  if (step === 0) {
    content = (
    <ReCAPTCHA sitekey={siteKey!} 
      onChange={(value) => { if (value) { 
        setTimeout(() => setStep(prevStep => prevStep + 1), 1000) 
      }}} 
    />)
  } else if (step === 1) {
    content = (
      <div className="flex-col items-center justify-center">
        <h1 className="text-2xl text-center mb-4">Are you sure?</h1>
        <div className="flex w-full gap-2">
          <Button onClick={handleClick} className="flex-1">
            Confirm
          </Button>
          <Button onClick={handleClickTooBad} className="flex-1">
            Deny
          </Button>
        </div>
      </div>
    )
  } else if (step === 2) {
    content = (
      <div className="flex-col items-center justify-center">
        <h1 className="text-2xl text-center mb-4">Are you really, really sure?</h1>
        <div className="flex w-full gap-2">
          <Button onClick={handleClick} className="flex-1">
            Confirm
          </Button>
          <Button onClick={handleClickTooBad} className="flex-1">
            Deny
          </Button>
        </div>
      </div>
    )
  } else if (step === 11) {
    content = <h1 className="text-2xl">Damn.</h1>
  } else if (step === 12) {
    content = <h1 className="text-2xl">Too bad bro.</h1>
  } else if (step === 3) {
    content = <div className="flex-col items-center justify-center"><Spinner className="mb-4 w-full"/><p className="text-2xl text-center">Loading...</p></div>
  } else if (step === 4) {
    content = <div className="flex-col items-center justify-center"><Spinner className="mb-4 w-full"/><p className="text-2xl text-center">Checking IP...</p></div>
  }else if (step === 5) {
  content = (
    <div className="flex-col items-center justify-center w-full">
      <p className="text-2xl text-center mb-4">Volume set to {slider[0]}. Maybe.</p>
      <Button className="w-full" onClick={() => setIsReleased(false)}>Close</Button>
    </div>
  );
}

  const handleMouseUp = (e: React.MouseEvent<HTMLElement>) => {
    if (e.button === 0) {
      setIsReleased(true)
    }
  }

  return (
    <main className="w-screen  h-screen  flex justify-center items-center">
      <div className="w-1/6 text-center shadow-[2px_0px_5px_0px_rgba(0,_0,_0,_0.2)] rounded-md p-6 shadow-">
        <h1 className="text-3xl mb-6">Adjust volume</h1>

        <p className="text-3xl mb-6">{slider[0]}</p>

        <Slider 
          onMouseUp={handleMouseUp}
          value={slider} 
          max={100} step={1}
          onValueChange={(value) => setSlider(([] as number[]).concat(value))} 
        />    
      </div>
      <Dialog open={isReleased}>
        <DialogContent>
          {content}
        </DialogContent>
      </Dialog>
    </main>
  );
};