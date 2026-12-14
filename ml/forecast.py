import pandas as pd

df = pd.read_excel("data/Adidas US Sales Datasets.xlsx", header=4)
df = df.drop(columns=["Unnamed: 0"])
df = df.set_index("Invoice Date")

monthly = df["Total Sales"].resample("MS").sum()
print(monthly)
print(len(monthly))