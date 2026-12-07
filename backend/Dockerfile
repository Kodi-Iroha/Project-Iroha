
# 使用官方的 Node.js 環境來當作我們的主機板
FROM node:18

# 設定工作目錄在容器裡面的 /app
WORKDIR /app

# 把專案的 package.json 複製進去並安裝相依套件
COPY package*.json ./
# RUN npm install

# 把剩下的所有後端程式碼（包含剛剛寫的 server.js）複製進去
COPY . .

# 開放後端的 3000 連接埠
EXPOSE 3000

# 啟動伺服器的指令
CMD ["node", "server.js"]

