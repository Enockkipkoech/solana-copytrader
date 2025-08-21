import axios  from 'axios';
import * as Solana from '@solana/web3.js';
import { Buffer } from 'buffer';

const main = async () => {
    console.log('SOLANA COPY TRADER!');
    const url = "https://api.devnet.solana.com";

    try {    

    const connection = new Solana.Connection(Solana.clusterApiUrl("testnet"), 'confirmed');
    const wallet = new Solana.PublicKey("mtvxtWCRR1BRhDo5bZGychSvuUyH6k4Jt6P31YbNZWu"); // 6DbyKEAU2MXcxqtmeFyNS1MCA8N9AXHFgTRPYauuQNGK
    const balance = (await connection.getBalance(wallet)) / Solana.LAMPORTS_PER_SOL;
    console.log(`${wallet} balance: `, balance);    
    const accInfo = await connection.getAccountInfo(wallet);
    console.log(`${wallet} INfo: `, (accInfo));
    const data = Buffer.from(accInfo!.data);
    console.log(data.toString());

    } catch (error: any) {
        console.log(error);
    }

   
   
    }

main();
