export function Button({ type, ...props }: React.ComponentProps<"button">) {
	return (
		<button
			style={{
				backgroundColor: "#000",
				color: "#fff",
				border: 0,
				borderRadius: "16px",
				height: "32px",
				paddingInline: "16px",
			}}
			type={type ?? "button"}
			{...props}
		/>
	);
}
