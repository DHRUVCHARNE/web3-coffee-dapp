import {createWalletClient,custom,
    createPublicClient,parseEther,defineChain,formatEther
} from "https://esm.sh/viem";
import { contractAddress,coffeeAbi } from "./constants-js.js";

let walletClient
let publicClient
const connectButton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton")
const ethAmountInput = document.getElementById("ethAmount")
const balanceButton = document.getElementById("balanceButton")
const withdrawButton = document.getElementById("withdrawButton")

//Connect
async function connect() {
if(typeof window.ethereum !=="undefined" ){
   walletClient = createWalletClient({
    transport: custom(window.ethereum)
   })
   await walletClient.requestAddresses()
   console.log("Connected!")
   connectButton.innerHTML="Connected!";
} else {
    console.log("Please install metamask");
    connectButton.innerHTML="Please install metamask";
}
}
//Get Chain
async function getCurrentChain(client) {
    const chainId = await client.getChainId()
    console.log("Current chain ID:", chainId)
    const currentChain = defineChain({
      id: chainId,
      name: "customChain",
        nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
        rpcUrls: {
            default: { http: ["http://localhost:8545"] },
        },
    })
    return currentChain
}
//Fund
async function fund() {
    const ethAmount = ethAmountInput.value;
    console.log(`Funding with ${ethAmount}. . .`)

    if(typeof window.ethereum !=="undefined" ){
   walletClient = createWalletClient({
    transport: custom(window.ethereum)
   })
   const [connectedAccount]=await walletClient.requestAddresses()
   const currentChain=await getCurrentChain(walletClient)
   publicClient = createPublicClient({
    transport: custom(window.ethereum)
   })
   const {request} = await publicClient.simulateContract({
    address: contractAddress,
    abi:coffeeAbi,
    functionName:"fund",
    account: connectedAccount,
    chain: currentChain,
    value: parseEther(ethAmount)
   })
   const hash = await walletClient.writeContract(request)
    console.log(`Transaction hash: ${hash}`)
   
} else {
    connectButton.innerHTML="Please install metamask";
}
}

//Withdraw
async function withdraw() {
    
    console.log(`Withdrawing funds. . .`)

    if(typeof window.ethereum !=="undefined" ){
   walletClient = createWalletClient({
    transport: custom(window.ethereum)
   })
   const [connectedAccount]=await walletClient.requestAddresses()
   const currentChain=await getCurrentChain(walletClient)
   publicClient = createPublicClient({
    transport: custom(window.ethereum)
   })
   const {request} = await publicClient.simulateContract({
    address: contractAddress,
    abi:coffeeAbi,
    functionName:"withdraw",
    account: connectedAccount,
    chain: currentChain
   })
   const hash = await walletClient.writeContract(request)
    console.log(`Transaction hash: ${hash}`)
   
} else {
    connectButton.innerHTML="Please install metamask";
}
}

//Get Balance
async function getBalance() {
    console.log("Getting balance. . .")
    if(typeof window.ethereum !=="undefined" ){
   publicClient = createPublicClient({
    transport: custom(window.ethereum)
   })
   const balance = await publicClient.getBalance({
    address: contractAddress,
   })
   console.log(`Contract balance: ${formatEther(balance)} ETH`)
} else {
    connectButton.innerHTML="Please install metamask";
}
}

connectButton.onclick=connect;
fundButton.onclick=fund;
balanceButton.onclick=getBalance;
withdrawButton.onclick=withdraw;