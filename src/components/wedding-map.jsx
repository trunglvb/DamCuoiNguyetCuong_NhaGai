import React, { useState } from "react";
import { ArrowUpRight, MapPin, Heart } from "lucide-react";
import { wedding } from "../wedding";
import "./wedding-map.css";

export function WeddingMap() {
	const brideEvent = wedding.events.find(
		(item) => item.id === "main-wedding",
	);
	const groomEvent = wedding.events.find(
		(item) => item.id === "wedding-ceremony",
	);
	const locations = {
		bride: {
			label: "NHÀ GÁI",
			title: "Tư gia nhà gái",
			address: brideEvent.address,
			mapHeading: "THÀNH VINH",
			query: "20.235224,105.593567",
			searchUrl: "https://maps.app.goo.gl/zk1iPtbbhxVnKs7p6",
			event: brideEvent,
		},
		groom: {
			label: "NHÀ TRAI",
			title: "Tư gia nhà trai",
			address: groomEvent.address,
			mapHeading: "HỒNG QUANG",
			query: "19.5548274,105.7976362",
			searchUrl: "https://maps.app.goo.gl/H5A1EGPGxgzvfHsB7",
			event: groomEvent,
		},
	};
	const [side, setSide] = useState("bride");
	const location = locations[side];
	const embedUrl = `https://www.google.com/maps?${new URLSearchParams({ q: location.query, output: "embed", hl: "vi", z: "17" })}`;
	const date = new Date(`${location.event.date}T12:00:00`);
	return (
		<section
			className="venue-section"
			id="wedding-map"
			aria-labelledby="venue-title"
		>
			<header className="wedding-section-head">
				<span className="eyebrow">05 / ĐƯỜNG ĐẾN NGÀY CHUNG ĐÔI</span>
				<h2 id="venue-title">
					Hẹn gặp bạn <em>ở nơi này.</em>
				</h2>
				<p>
					Một chuyến đi, một lời chúc, một ngày thật nhiều yêu thương.
				</p>
			</header>
			<div className="venue-postcard">
				<div className="venue-postcard-copy">
					<div className="venue-postcard-top">
						<div className="venue-event-label">
							<span className="venue-home-icon">
								<MapPin
									size={25}
									strokeWidth={1}
									aria-hidden="true"
								/>
							</span>
							<span className="wedding-small-label">
								{location.event.title.toLocaleUpperCase(
									"vi-VN",
								)}
							</span>
						</div>
						<span className="venue-stamp" aria-hidden="true">
							<Heart size={20} strokeWidth={1} />
							<span>N & C</span>
						</span>
					</div>
					<h3>
						Tư gia{" "}
						<em>{side === "bride" ? "nhà gái." : "nhà trai."}</em>
					</h3>
					<address>{location.address}</address>
					<div
						className="venue-location-tabs"
						role="group"
						aria-label="Chọn địa điểm hai gia đình"
					>
						{Object.entries(locations).map(([key, item]) => (
							<button
								key={key}
								type="button"
								className={side === key ? "active" : ""}
								aria-pressed={side === key}
								onClick={() => setSide(key)}
							>
								{item.label}
							</button>
						))}
					</div>
					<div className="venue-date-line">
						<time dateTime={location.event.date}>
							{new Intl.DateTimeFormat("vi-VN", {
								weekday: "long",
								day: "2-digit",
								month: "2-digit",
								year: "numeric",
							}).format(date)}
						</time>
					</div>
				</div>
				<div className="venue-map-panel">
					<div className="venue-map-heading">
						<span className="wedding-small-label">
							{location.mapHeading}
						</span>
						<span>Thanh Hóa, Việt Nam</span>
					</div>
					<iframe
						className="venue-map-embed"
						title={`Google Maps — vị trí ${location.title}`}
						src={embedUrl}
						loading="lazy"
						allowFullScreen
						referrerPolicy="no-referrer-when-downgrade"
					/>
					<a
						className="venue-open-map"
						href={location.searchUrl}
						target="_blank"
						rel="noopener noreferrer"
					>
						<span>
							<MapPin size={16} aria-hidden="true" />
							Mở trong Google Maps
						</span>
						<ArrowUpRight size={19} aria-hidden="true" />
					</a>
				</div>
			</div>
			<p className="venue-signoff">
				Mọi con đường hôm ấy, <em>đều dẫn về niềm vui.</em>
			</p>
		</section>
	);
}
