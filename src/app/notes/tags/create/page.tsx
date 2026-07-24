import TagForm from "@/components/tags/TagForm"

function CreateTagPage() {
    return (
        <div className="mx-auto w-full max-w-3xl p-8">
            <h1 className="mb-8 text-3xl font-bold">
                Create Tag
            </h1>

            <TagForm />
        </div>
    )
}

export default CreateTagPage