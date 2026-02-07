export default function VideoPlayer({ videoId, title }) {
    return (
        <div className="aspect-video w-full bg-black rounded-xl overflow-hidden shadow-lg relative">
            <iframe
                src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
                title={title}
                className="absolute top-0 left-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
    );
}
