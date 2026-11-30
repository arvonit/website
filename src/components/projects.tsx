import Link from 'next/link';
import Image from 'next/image';
import rubik from '../../public/projects/rubik.png';
import tummy from '../../public/projects/tummy.png';
import tkwii from '../../public/projects/tkwii.png';
import ExternalLink from './external-link';

export default function Projects() {
  return (
    <div className="mt-6 space-y-8">
      <h2 className="text-2xl font-semibold tracking-tight mb-4 dark:text-white">Projects</h2>

      {/* Tummy */}
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 space-y-8 md:space-y-0 items-center shadow-xs border border-gray-200 dark:border-[#333333] rounded-xl p-5 sm:p-6 bg-white/60 dark:bg-white/[0.03] transition-colors hover:border-sky-300 dark:hover:border-sky-800">
        {/* Picture */}
        <div className="basis-1/3 w-1/2">
          <Image
            src={tummy}
            alt="Screenshot of the Tummy iOS app"
            placeholder="blur"
            className="rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="basis-2/3">
          <h4 className="text-lg font-medium mb-3 dark:text-white">Tummy</h4>
          <div className="prose dark:prose-invert">
            <p>
              A native iOS app for ranking restaurants, bars, cafes, and dessert spots with friends.
              Instead of picking a score, you answer a few &ldquo;Which did you like more?&rdquo;
              comparisons, and each place&apos;s score comes from its rank on a bell curve, so a 10
              actually means something. Built with SwiftUI, MapKit, and Supabase.
            </p>

            {/* Code Link */}
            <Link
              href="https://github.com/Arvonit/tummy"
              className="inline-flex items-center space-x-1">
              <span>Code</span>
              <ExternalLink />
            </Link>
          </div>
        </div>
      </div>

      {/* Torch Kart Wii */}
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 space-y-8 md:space-y-0 items-center shadow-xs border border-gray-200 dark:border-[#333333] rounded-xl p-5 sm:p-6 bg-white/60 dark:bg-white/[0.03] transition-colors hover:border-sky-300 dark:hover:border-sky-800">
        {/* Picture */}
        <div className="basis-1/3 w-1/2">
          <Image
            src={tkwii}
            alt="Torch Kart Wii driving in Mario Kart Wii on the Dolphin emulator"
            placeholder="blur"
            className="rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="basis-2/3">
          <h4 className="text-lg font-medium mb-3 dark:text-white">Torch Kart Wii</h4>
          <div className="prose dark:prose-invert">
            <p>
              A bot that plays Mario Kart Wii on the Dolphin emulator. It&apos;s a CNN based on
              NVIDIA&apos;s end-to-end self-driving model, trained in PyTorch on my own recorded
              gameplay, that reads live screen captures and outputs steering in real time. Inspired
              by Kevin Hughes&apos;{' '}
              <Link href="https://github.com/kevinhughes27/TensorKart">TensorKart</Link>.
            </p>

            {/* Code Link */}
            <Link
              href="https://github.com/Arvonit/tkwii"
              className="inline-flex items-center space-x-1">
              <span>Code</span>
              <ExternalLink />
            </Link>
          </div>
        </div>
      </div>

      {/* sqlfs */}
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 space-y-8 md:space-y-0 items-center shadow-xs border border-gray-200 dark:border-[#333333] rounded-xl p-5 sm:p-6 bg-white/60 dark:bg-white/[0.03] transition-colors hover:border-sky-300 dark:hover:border-sky-800">
        {/* Description */}
        <div>
          <h4 className="text-lg font-medium mb-3 dark:text-white">sqlfs</h4>
          <div className="prose dark:prose-invert">
            <p>
              A user-space filesystem that stores every file, folder, and symlink in a single SQLite
              database. Written in C++26 against libfuse&apos;s low-level API, it mounts on macOS
              through macFUSE&apos;s FSKit backend with no kernel extension.
            </p>

            {/* Code Link */}
            <Link
              href="https://github.com/Arvonit/sqlfs"
              className="inline-flex items-center space-x-1">
              <span>Code</span>
              <ExternalLink />
            </Link>
          </div>
        </div>
      </div>

      {/* Rubik's Cube Solver */}
      <div className="flex flex-col md:flex-row space-x-0 md:space-x-8 space-y-8 md:space-y-0 items-center shadow-xs border border-gray-200 dark:border-[#333333] rounded-xl p-5 sm:p-6 bg-white/60 dark:bg-white/[0.03] transition-colors hover:border-sky-300 dark:hover:border-sky-800">
        {/* Picture */}
        <div className="basis-1/3 w-1/2">
          <Image
            src={rubik}
            alt="The homepage of my solver, showing a map of a Rubik's cube and a button to solve"
            placeholder="blur"
            className="rounded-lg"
          />
        </div>

        {/* Description */}
        <div className="basis-2/3">
          <h4 className="text-lg font-medium mb-3 dark:text-white">Rubik&apos;s Cube Solver</h4>
          <div className="prose dark:prose-invert">
            <p>
              I created this app as an honors project for my Data Structure and Algorithms class.
              Users can paint (fill out) a map of their Rubik&apos;s Cube and will receive the
              necessary moves to solve their cube. It can typically solve a cube in under a second.
            </p>
            <p>
              Under the hood, this solver uses a custom implementation of{' '}
              <Link href="http://kociemba.org/cube.htm">
                Herbert Kociemba&apos;s Two-Phase algorithm
              </Link>
              , written in Python. The frontend, written in React, calls an endpoint, written using
              FastAPI, to solve the cube and receive the necessary moves to solve.
            </p>

            {/* Links */}
            <div className="flex flex-row space-x-4">
              <Link
                href="https://github.com/Arvonit/rubik"
                className="inline-flex items-center space-x-1">
                <span>Code</span>
                <ExternalLink />
              </Link>
              <Link href="https://rubik.arvind.me" className="inline-flex items-center space-x-1">
                <span>Website</span>
                <ExternalLink />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
