const getAllpost =(req,res)=>{
    const post =[
        {id:1, title:"controllers post1"},
        {id:2, title:"controllers post2",}
    ]
    res.status(200).json({
        message:"Post fetched successfully",
        data:post
    });
};

module.exports = {getAllpost};