type StudentPageProps = {
	params: Promise<{ id: string }>;
};

export default async function StudentDetails({ params }: StudentPageProps) {
	const { id } = await params;

	return (
		<section>
			<h1>Student details</h1>
			<p>Student ID: {id}</p>
		</section>
	);
}
