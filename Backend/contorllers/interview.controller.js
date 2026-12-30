import fs from " fs"


export const analyzeResume = async(req , res)=>{
    try {
        if(!req.file){
            return res.status(400).json({message:"Resume required"})
        }
        const filepath = req.file.path

        const fileBuffer = await fs.promises.readFile(filepath)
        const uint8Array = new Uint8Array(fileBuffer)

        
    } catch (error) {
        
    }
}