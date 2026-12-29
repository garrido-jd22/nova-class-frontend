import Audiences from "@/features/home/components/audiences/audiences";
import Cta from "@/features/home/components/cta/cta";
import Hero from "@/features/home/components/hero/hero";
import HowItWorks from "@/features/home/components/how-it-works/how-it-works";

export default function HomePage() {
    return (
        <>
            <Hero />
            <HowItWorks />
            <Audiences />
            <Cta />
        </>
    );
}
