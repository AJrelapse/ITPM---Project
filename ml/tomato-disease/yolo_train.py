from ultralytics import YOLO

def main():
    model = YOLO("yolo26s.pt")

    model.train(
        data="data.yaml",
        epochs=50,
        imgsz=640,
        batch=6,
        device=0,
        workers=4,
        cache=True
    )

if __name__ == "__main__":
    main()