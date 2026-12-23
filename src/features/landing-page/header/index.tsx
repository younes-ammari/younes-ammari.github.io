import Image from "next/image";
import { profileImage } from "@/data/general";
import ActionButtons from "./action-buttons";
import getContent from "@/data/content";

export default function Header() {
    const { profile, links } = getContent();

    return (
        <header className="bg-background">
            <div className="max-w-6xl mx-auto px-4 py-6">
                <div className="flex flex-col sm:flex-row items-center justify-between mb-6 space-y-4 sm:space-y-0">
                    <div className="flex items-center flex-wrap justify-center sm:justify-start text-center sm:text-left">
                        <Image
                            src={profileImage}
                            alt="Profile"
                            width={80}
                            height={80}
                            draggable={false}
                            className="h-[8rem] w-[8rem] rounded-full mr-4"
                        />
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-bold">{profile["full-name"]}</h1>
                            <p className="text-lg sm:text-xl text-accent-foreground">
                                {profile.title}
                            </p>
                        </div>
                    </div>

                    <ActionButtons
                        profile={profile}
                        links={links}
                    />
                </div>
                {/* <FilterNav
          filterButtons={filterButtons}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        /> */}
            </div>
        </header>
    );
}