import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { Maximize2, X } from "lucide-react";
import overview from "@/public/assets/northstar-overview.png";
import proxmox from "@/public/assets/northstar-proxmox.png";
import prometheus from "@/public/assets/northstar-prometheus.png";
import uptime from "@/public/assets/northstar-uptime.png";
import performance from "@/public/assets/northstar-performance.png";
import thermal from "@/public/assets/northstar-thermal.png";

function Screenshot({ src, caption }: { src: StaticImageData; caption: string }) {
  const viewer = useRef<HTMLDialogElement>(null);
  return (
    <figure className="space-y-2">
      <button
        type="button"
        aria-label={`Enlarge screenshot: ${caption}`}
        onClick={() => viewer.current?.showModal()}
        className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus-visible:outline-purple-1"
      >
        <Image src={src} alt={caption} unoptimized className="h-auto w-full" />
        <Maximize2 className="absolute right-2 top-2 size-9 rounded-full bg-black/80 p-2 text-white" />
      </button>
      <figcaption className="text-sm text-zinc-400">{caption}</figcaption>
      <dialog
        ref={viewer}
        onCancel={(event) => event.stopPropagation()}
        onClose={(event) => event.stopPropagation()}
        aria-label={caption}
        className="fixed inset-0 m-auto max-h-[96dvh] max-w-[96vw] overflow-auto rounded-xl bg-dark-1 text-white backdrop:bg-black/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) viewer.current?.close();
        }}
      >
        <div className="sticky left-0 top-0 flex justify-end bg-dark-1">
          <button type="button" aria-label="Close screenshot" onClick={() => viewer.current?.close()} className="p-3">
            <X />
          </button>
        </div>
        <Image src={src} unoptimized alt={caption} className="h-auto max-w-none" />
      </dialog>
    </figure>
  );
}

const results = [
  ["Host CPU utilization","30.9%","3.0%"],
  ["CPU temperature","87°C","≈57°C"],
  ["Cooling fan speed","≈6,000 RPM","≈3,400 RPM"],
  ["System journal entries per 10 seconds","9,943","0 observed"],
  ["Cluster quorum","Healthy","Healthy"],
  ["Monitoring VM","Running","Running"],
];

export default function Northstar() {
  return (
    <article className="min-w-0 space-y-4 md:col-span-2">
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">01</p>
        <h3 className="font-glancyr700 text-2xl text-white">Monitoring my Proxmox cluster</h3>
        <Screenshot
          src={overview}
          caption="Grafana overview of both hosts, including compute, storage, traffic and uptime."
        />
        <p>I built Northstar to track resource use, spot outages and diagnose performance issues across two laptops I repurposed as Proxmox hosts.</p>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">2 physical nodes</li>
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">8 logical CPU threads</li>
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">38.88 GiB combined RAM</li>
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">5 configured virtualized workloads</li>
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">10 availability monitors</li>
          <li className="rounded-xl bg-white/5 p-3 font-semibold text-purple-1">1 Gbps dedicated cluster link</li>
        </ul>
      </section>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">02</p>
        <h3 className="font-glancyr700 text-2xl text-white">Hosts and workloads</h3>
        <p>I run three VMs for web hosting, monitoring and a Kali Linux lab, plus containers for Pi-hole and data aggregation. I use Linux bridges and NAT for networking, and Tailscale and SSH for private access.</p>
        <Screenshot
          src={proxmox}
          caption="Proxmox nodes, quorum and workload allocation."
        />
      </section>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">03</p>
        <h3 className="font-glancyr700 text-2xl text-white">Cluster networking</h3>
        <p>After Corosync logs showed Wi-Fi dropouts, I made dedicated Gigabit Ethernet the primary cluster link and kept Wi-Fi as a backup. In 50-packet tests each way, round trips averaged 0.28–0.39 ms with zero packet loss.</p>
      </section>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">04</p>
        <h3 className="font-glancyr700 text-2xl text-white">Metrics and dashboards</h3>
        <p>I deployed Prometheus, Grafana and Alertmanager on Ubuntu Server with Docker Compose. Prometheus collects Node Exporter metrics from both hosts. I use PromQL to compare resource use, temperatures, fan speeds and network traffic alongside cluster health.</p>
        <p>I restricted exporter access with systemd and use SSH tunnels to reach the dashboards.</p>
        <Screenshot
          src={prometheus}
          caption="Prometheus targets for both hosts, Prometheus and Alertmanager."
        />
      </section>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">05</p>
        <h3 className="font-glancyr700 text-2xl text-white">Service availability</h3>
        <p>I use Uptime Kuma to check ten endpoints over HTTP, TCP and ICMP. Gateway and internet checks help me distinguish service failures from network outages. Because Kuma runs on-site, it can miss a full site outage.</p>
        <Screenshot
          src={uptime}
          caption="All ten Uptime Kuma checks were healthy at capture."
        />
      </section>
      <section className="space-y-4 rounded-3xl border border-purple-1 bg-purple-1/10 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">06 / INCIDENT CASE STUDY</p>
        <h3 className="font-glancyr700 text-3xl text-purple-1 md:text-5xl">Diagnosing a Linux power-management loop</h3>
        <p className="text-xl font-semibold text-white">Reducing unnecessary CPU utilization by 90%</p>
        <h4 className="pt-3 font-glancyr700 text-xl text-purple-1">Detection</h4>
        <p>Grafana showed one host holding near 31% CPU under light load. Temperatures stayed above 80°C and peaked at 88°C, with the fan near 6,000 RPM. A previous heatsink replacement made me suspect a cooling problem.</p>
        <h4 className="pt-3 font-glancyr700 text-xl text-purple-1">Investigation</h4>
        <p>I checked processes, thermal throttling counters and system logs. The systemd-logind service was using 83% of one logical CPU, with additional load from D-Bus, systemd and the journal.</p>
        <p>I counted 9,943 journal entries in ten seconds. In journalctl, I found the same failed suspend attempt repeating. I had masked the suspend targets to keep the laptop running with its lid closed, but the lid switch kept requesting suspend.</p>
        <h4 className="pt-3 font-glancyr700 text-xl text-purple-1">Resolution</h4>
        <p>I added a persistent systemd override to ignore lid-switch events and disable automatic idle actions. I left the suspend targets masked.</p>
        <p>After restarting systemd-logind, I verified the fix in process data, logs, Prometheus and Grafana. The monitoring VM stayed online and both nodes retained quorum.</p>
        <h4 className="pt-3 font-glancyr700 text-xl text-purple-1">Measured results</h4>
        <table className="w-full table-fixed text-left text-xs tabular-nums md:text-base">
          <thead className="text-purple-1">
            <tr><th className="w-2/5">Metric</th><th>Before</th><th>After</th></tr>
          </thead>
          <tbody>
            {results.map(([metric, before, after]) => (
              <tr key={metric} className="border-t border-white/15">
                <th scope="row" className="py-3 pr-2 font-medium">{metric}</th>
                <td>{before}</td>
                <td className="font-semibold text-white">{after}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-3 md:grid-cols-3">
          {[
            ["90%", "lower host CPU utilization"],
            ["≈30°C", "lower CPU temperature"],
            ["≈44%", "lower cooling fan speed"],
          ].map(([value, label]) => (
            <p key={label} className="rounded-xl bg-purple-1 p-4 text-dark-1">
              <strong className="block font-glancyr700 text-3xl">{value}</strong>
              {label}
            </p>
          ))}
        </div>
        <p>These measurements cover the incident and the monitoring period immediately afterward.</p>
        <h4 className="pt-3 font-glancyr700 text-xl text-purple-1">Performance validation</h4>
        <h5 className="font-semibold text-white">CPU and disk activity</h5>
        <Screenshot
          src={performance}
          caption="CPU use and disk writes dropped immediately after the fix. Memory use stayed steady."
        />
        <h5 className="font-semibold text-white">Thermal recovery</h5>
        <Screenshot
          src={thermal}
          caption="CPU temperature fell from 87°C to about 57°C as the fan slowed from roughly 6,000 to 3,400 RPM."
        />
      </section>
      <section className="space-y-4 rounded-3xl border border-white/10 bg-zinc-900 p-4 leading-relaxed text-zinc-300 md:p-8">
        <p className="font-mono text-xs text-purple-1">07</p>
        <h3 className="font-glancyr700 text-2xl text-white">What I learned</h3>
        <p>Matching Grafana trends with Linux logs helped me trace an apparent cooling problem to a software loop and verify the fix.</p>
      </section>
    </article>
  );
}
