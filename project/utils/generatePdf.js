
import puppeteer from "puppeteer";
import  path from 'path';

export const generatePDF = async(templete, pathname) => {

    const browser =  await puppeteer.launch();
    const page = await browser.newPage()

    await page.setContent(templete,{waitUntil: "networkidle0"})

    const fileName = `pdf_${new Date().toLocaleDateString()}.pdf`
    const filePath = path.join(pathname,fileName);
    await page.pdf({
        path:filePath,
        format:'A4',
        printBackground:true
    })

    await browser.close()
    
    return filePath;
}
