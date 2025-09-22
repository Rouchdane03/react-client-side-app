const BlogPost = ({title="default title", children})=>{

    return (
    <>
            <h1>{title}</h1>
            <div>{children}</div>
    </>);
}

export default BlogPost;