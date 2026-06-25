
function Figure({ data }) {
   const { url, desc, } = data;

    return (
        <figure>
            <img src={url} alt={desc} />
            <figcaption>
             {desc}
            </figcaption>
        </figure>
    );
}
export default Figure;