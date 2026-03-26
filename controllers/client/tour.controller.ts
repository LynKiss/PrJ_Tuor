import { Request, Response } from "express";
import sequelize from "../../config/database";
import { QueryTypes } from "sequelize";

const normalizeTourData = (tour: any) => {
  if (tour.images) {
    try {
      const parsedImages = JSON.parse(tour.images);

      if (Array.isArray(parsedImages)) {
        tour.image = parsedImages[0];
        tour.imagesList = parsedImages;
      } else if (typeof parsedImages === "string") {
        tour.image = parsedImages;
        tour.imagesList = [parsedImages];
      } else {
        tour.image = tour.images;
        tour.imagesList = [tour.images];
      }
    } catch {
      const imageList = String(tour.images)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

      tour.imagesList = imageList.length > 0 ? imageList : [tour.images];
      tour.image = tour.imagesList[0];
    }
  } else {
    tour.imagesList = [];
  }

  tour.price_special = parseFloat(tour.price_special) || 0;
  return tour;
};

export const index = async (req: Request, res: Response) => {
  const slugCategory = req.params.slugCategory;

  const tours = await sequelize.query(
    `
      SELECT
        tours.*,
        price * (1 - discount / 100) AS price_special
      FROM tours
      JOIN tours_categories ON tours.id = tours_categories.tour_id
      JOIN categories ON tours_categories.category_id = categories.id
      WHERE categories.slug = :slugCategory
        AND categories.deleted = false
        AND categories.status = 'active'
        AND tours.deleted = false
        AND tours.status = 'active'
    `,
    {
      replacements: { slugCategory },
      type: QueryTypes.SELECT,
    }
  ) as any[];

  tours.forEach((item) => normalizeTourData(item));

  res.render("client/pages/tour/index", {
    pageTitle: "Danh sach tour",
    tours,
  });
};

export const detail = async (req: Request, res: Response) => {
  const slugTour = req.params.slugTour;

  const result = await sequelize.query(
    `
      SELECT
        *,
        price * (1 - discount / 100) AS price_special
      FROM tours
      WHERE slug = :slugTour
        AND deleted = false
        AND status = 'active'
      LIMIT 1
    `,
    {
      replacements: { slugTour },
      type: QueryTypes.SELECT,
    }
  ) as any[];

  const tour = result[0];

  if (!tour) {
    return res.redirect("/categories");
  }

  normalizeTourData(tour);

  res.render("client/pages/tour/detail", {
    pageTitle: "Chi tiet tour",
    tour,
  });
};
