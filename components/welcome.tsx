import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface WelcomeProps {
  disabled: boolean;
  startButtonText: string;
  onStartCall: () => void;
}

export const Welcome = ({
  disabled,
  startButtonText,
  onStartCall,
  ref,
}: React.ComponentProps<'div'> & WelcomeProps) => {
  return (
    <section
      ref={ref}
      inert={disabled}
      className={cn(
        'bg-background fixed inset-0 mx-auto flex h-svh flex-col items-center justify-center text-center',
        disabled ? 'z-10' : 'z-20'
      )}
    >
      <div className="relative inline-block">
        {/* GIF */}
        <img src="/Jarvis.gif" alt="Jarvis" className="h-auto w-[1000px]" />

        {/* Overlay content */}
        <div className="bg-opacity-70 absolute bottom-6 left-1/2 inline-block -translate-x-1/2 transform rounded-lg bg-black px-6 py-4 text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={() => {
              // Play button click sound
              const clickSound = new Audio('/button-click.m4a');
              clickSound.volume = 0.3;
              clickSound.play();

              // Call your original function
              onStartCall();
            }}
            className="mt-4 w-100 font-mono"
          >
            {startButtonText}
          </Button>
        </div>
      </div>
      <footer className="fixed bottom-5 left-0 z-20 flex w-full items-center justify-center">
        <p className="text-fg1 max-w-prose pt-1 text-xs leading-5 font-normal text-pretty md:text-sm">
          Need any Help? call at{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://wa.me/918826823867?text=I%20need%20Help%20about%20Jarvis"
            className="underline"
          >
            +918826823867
          </a>
          .
        </p>
      </footer>
    </section>
  );
};
