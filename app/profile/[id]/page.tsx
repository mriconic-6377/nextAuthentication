export default async function UserProfile({params}: any )
{
    const { id } = await params;
    return <div
    className="flex flex-col justify-center items-center h-screen gap-5 text-6xl "
    >
        <h1>it is for user :{'   '}    
            <span className=" bg-gray-600  ">{id}</span>
        </h1>
    </div>

}